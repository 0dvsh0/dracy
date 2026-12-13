"""v2 fixed agent: same loop as v1, plus ONLY the fixes v1 traces demanded.

1. Structured tool errors: tool failures return a JSON envelope
   {status, error_type, message, hint} and the Sentry tool span carries a
   low-cardinality `error.type` taxonomy code (was: free-form strings).
2. Deterministic output pruning: run_pytest/read_file/apply_edit results are
   capped (head+tail with an omitted-char count) before entering history,
   and older tool messages are compacted when history grows — this stops
   `gen_ai.usage.input_tokens` compounding on raw -vv dumps (was: verbatim).
3. Retry circuit breaker: the identical failing tool call is not executed a
   third time, and after 3 consecutive tool errors the model gets one
   explicit "change strategy" message (was: silent retry loops).
4. No-progress guard (v1 task 012 hit max_turns tinkering AFTER tests passed):
   repeating the identical read/list/test call with no successful edit in
   between is blocked on the third execution, and a passing run_pytest
   injects one "finish now" message instead of inviting more hardening.
"""
import json
import os
import re
import time

from src.agent_v1 import AgentResult, make_client
from src.telemetry import (chat_span, execute_tool_span, invoke_agent_span,
                           record_chat_response, record_tool_result)
from src.tools import TOOL_DEFINITIONS, TOOL_DESCRIPTIONS, SandboxTools

AGENT_NAME = "Coding Agent v2"
MAX_TURNS = 15
HISTORY_CHAR_LIMIT = 14000
SYSTEM_PROMPT = (
    "You are an autonomous coding agent working in a small Python repository. "
    "Use the provided tools to explore the code, make the smallest correct "
    "edit, and run the tests. When run_pytest passes, finish immediately: "
    "do not refactor or harden further. If a tool returns a structured error, read its "
    "error_type and hint and change approach instead of repeating the call. "
    "When the fix is complete and tests pass, reply with a short summary "
    "and no tool calls.")

_HINTS = {
    "NOT_FOUND": "Check the path with list_files; paths are workspace-relative.",
    "EDIT_NOT_FOUND": "old_str was not found. Re-read the file and copy the exact text.",
    "EDIT_AMBIGUOUS": "old_str occurs more than once. Include more surrounding context.",
    "PATH_ESCAPE": "Keep every path inside the workspace.",
    "BAD_ARGUMENTS": "Fix the tool arguments to match the schema: correct names, valid JSON.",
    "UNKNOWN_TOOL": "Call only the tools that were provided.",
    "TOOL_TIMEOUT": "The tool timed out. Run a narrower command or check for infinite loops.",
    "RETRY_BLOCKED": "This exact call already failed twice. Change strategy instead of retrying.",
}


def _error_code(exc):
    msg = str(exc)
    if isinstance(exc, FileNotFoundError):
        return "NOT_FOUND"
    if isinstance(exc, (IsADirectoryError, NotADirectoryError)):
        return "BAD_ARGUMENTS"
    if "escapes sandbox" in msg:
        return "PATH_ESCAPE"
    if "expected exactly 1 occurrence" in msg:
        found = re.search(r"found (\d+)", msg)
        return "EDIT_AMBIGUOUS" if found and int(found.group(1)) > 1 else "EDIT_NOT_FOUND"
    if "unknown tool" in msg:
        return "UNKNOWN_TOOL"
    if isinstance(exc, (KeyError, TypeError, json.JSONDecodeError)):
        return "BAD_ARGUMENTS"
    return type(exc).__name__.upper()


def _prune(name, output):
    """Cap a tool result before it enters (and re-enters) model history."""
    limit = {"run_pytest": 2500, "read_file": 4500, "apply_edit": 2500}.get(name, 2000)
    if len(output) <= limit:
        return output
    head_len, tail_len = int(limit * 0.6), int(limit * 0.4)
    omitted = len(output) - head_len - tail_len
    return (f"{output[:head_len]}\n...[pruned {omitted} chars by harness "
            f"deterministic cap for {name}]...\n{output[-tail_len:]}")


def _compact(messages):
    """Replace older tool outputs with placeholders once history is large."""
    total = sum(len(str(m.get("content") or "")) for m in messages)
    if total <= HISTORY_CHAR_LIMIT:
        return
    for m in messages[:-2]:
        content = m.get("content")
        if m.get("role") == "tool" and isinstance(content, str) and len(content) > 400:
            m["content"] = f"[compacted tool output: {len(content)} chars pruned by harness]"


def _structured_error(name, code, message):
    return json.dumps({"status": "error", "tool": name, "error_type": code,
                       "message": message[:300], "hint": _HINTS.get(code, "Adjust and retry differently.")})


def _fail_span(span, code, output):
    span.status = "error"
    span.set_attribute("error.type", code)
    span.set_attribute("sentry.status.message", output[:300])
    record_tool_result(span, output)


def run_agent(workspace, task_prompt, client=None, model=None,
              max_turns=MAX_TURNS, agent_name=AGENT_NAME):
    from src.agent_v1 import _assistant_dict

    tools = SandboxTools(workspace)
    client = client or make_client()
    model = model or os.getenv("LLM_MODEL")
    if not model: raise RuntimeError("LLM_MODEL is not set (see .env.example)")
    provider = os.getenv("LLM_PROVIDER_NAME", "openai")
    messages = [{"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": task_prompt}]
    result, started = AgentResult(), time.monotonic()
    failures, executions, consecutive_errors = {}, {}, 0
    breaker_fired = pass_guidance_given = False
    with invoke_agent_span(agent_name, messages) as agent_span:
        for turn in range(1, max_turns + 1):
            result.turns = turn
            _compact(messages)
            with chat_span(agent_name, model, provider, messages, TOOL_DEFINITIONS) as span:
                response = client.chat.completions.create(
                    model=model, messages=messages, tools=TOOL_DEFINITIONS,
                    tool_choice="auto", temperature=0.0)
                result.add_tokens(*record_chat_response(span, response))
            assistant = _assistant_dict(response.choices[0].message)
            messages.append(assistant)
            if not assistant["tool_calls"]:
                result.final_text, result.finished = assistant["content"] or "", True
                break
            turn_tests_passed = False
            for tc in assistant["tool_calls"]:
                result.tool_calls += 1
                name, raw_args = tc["function"]["name"], tc["function"]["arguments"]
                try: args_for_span = json.loads(raw_args or "{}")
                except (TypeError, ValueError): args_for_span = {"_raw_arguments": raw_args}
                signature = (name, raw_args)
                with execute_tool_span(agent_name, name,
                                       TOOL_DESCRIPTIONS.get(name, ""), args_for_span) as span:
                    stagnant = (name in ("read_file", "list_files", "run_pytest")
                                and executions.get(signature, 0) >= 2)
                    if failures.get(signature, 0) >= 2 or stagnant:  # breaker: do not re-execute
                        why = "identical call already failed twice" if failures.get(signature, 0) >= 2 \
                            else "identical call already ran twice with no successful edit since"
                        output = _structured_error(name, "RETRY_BLOCKED", why)
                        _fail_span(span, "RETRY_BLOCKED", output)
                        result.tool_errors += 1; consecutive_errors += 1
                    else:
                        executions[signature] = executions.get(signature, 0) + 1
                        try:
                            raw_output = tools.dispatch(name, raw_args)
                            if raw_output.startswith("run_pytest timed out"):
                                raise TimeoutError(raw_output[:200])
                            output = _prune(name, raw_output)
                            record_tool_result(span, output)
                            if (name == "run_pytest" and raw_output.startswith("exit_code=")
                                    and not raw_output.startswith("exit_code=0")):
                                # v1 returned failing tests as status=ok spans (silent
                                # failure); v2 signals the failed result on the span.
                                span.status = "error"
                                span.set_attribute("error.type", "TESTS_FAILED")
                            consecutive_errors = 0; breaker_fired = False
                            if name == "apply_edit":
                                executions.clear()
                            if name == "run_pytest":
                                turn_tests_passed = raw_output.startswith("exit_code=0")
                                if not turn_tests_passed: pass_guidance_given = False
                        except Exception as exc:
                            code = _error_code(exc)
                            failures[signature] = failures.get(signature, 0) + 1
                            output = _structured_error(name, code, str(exc))
                            _fail_span(span, code, output)
                            result.tool_errors += 1; consecutive_errors += 1
                messages.append({"role": "tool", "tool_call_id": tc["id"], "content": output})
            if turn_tests_passed and not pass_guidance_given:
                pass_guidance_given = True
                messages.append({"role": "user", "content":
                    "[harness] run_pytest passes. Finish now with a short summary unless you "
                    "can name a specific failing case; do not refactor or harden further."})
            if consecutive_errors >= 3 and not breaker_fired:
                breaker_fired = True; consecutive_errors = 0
                messages.append({"role": "user", "content":
                    "[harness] The last tool calls failed repeatedly. Do not repeat them: "
                    "re-read the relevant file, inspect the exact error, and try a different edit."})
        if result.final_text:
            agent_span.set_attribute("gen_ai.output.messages", json.dumps(
                [{"role": "assistant", "parts": [{"type": "text", "content": result.final_text}]}]))
    result.latency_s = round(time.monotonic() - started, 3)
    return result
