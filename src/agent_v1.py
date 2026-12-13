"""v1 baseline: naive multi-turn tool-calling loop over an OpenAI-compatible
open-weight endpoint (LLM_BASE_URL / LLM_API_KEY / LLM_MODEL in .env).

Deliberately v1 (CONTEXT §2): raw tool output goes straight into history and
failed tools just feed their error text back — no circuit breaker, no pruning.
The only hard stop is the harness max_turns cap so eval runs always terminate.
"""
import json
import os
import time
from dataclasses import dataclass

from src.telemetry import (chat_span, execute_tool_span, invoke_agent_span,
                           mark_span_error, record_chat_response, record_tool_result)
from src.tools import TOOL_DEFINITIONS, TOOL_DESCRIPTIONS, SandboxTools

AGENT_NAME = "Coding Agent v1"
MAX_TURNS = 15
SYSTEM_PROMPT = (
    "You are an autonomous coding agent working in a small Python repository. "
    "Use the provided tools to explore the code, make the smallest correct "
    "edit, and run the tests. Tool results are returned to you verbatim; "
    "read errors carefully and adjust. When the fix is complete and tests "
    "pass, reply with a short summary and no tool calls.")


@dataclass
class AgentResult:
    final_text: str = ""
    finished: bool = False
    turns: int = 0
    tool_calls: int = 0
    tool_errors: int = 0
    input_tokens: int = 0
    output_tokens: int = 0
    latency_s: float = 0.0

    def add_tokens(self, tokens_in, tokens_out):
        self.input_tokens += tokens_in
        self.output_tokens += tokens_out


def make_client():
    from openai import OpenAI
    api_key = os.getenv("LLM_API_KEY")
    if not api_key: raise RuntimeError("LLM_API_KEY is not set (see .env.example)")
    return OpenAI(api_key=api_key, base_url=os.getenv("LLM_BASE_URL") or None)


def _assistant_dict(message):
    tool_calls = [{"id": tc.id, "type": "function",
                   "function": {"name": tc.function.name,
                                "arguments": tc.function.arguments or "{}"}}
                  for tc in (getattr(message, "tool_calls", None) or [])]
    return {"role": "assistant", "content": getattr(message, "content", None),
            "tool_calls": tool_calls}


def run_agent(workspace, task_prompt, client=None, model=None,
              max_turns=MAX_TURNS, agent_name=AGENT_NAME):
    tools = SandboxTools(workspace)
    client = client or make_client()
    model = model or os.getenv("LLM_MODEL")
    if not model: raise RuntimeError("LLM_MODEL is not set (see .env.example)")
    provider = os.getenv("LLM_PROVIDER_NAME", "openai")
    messages = [{"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": task_prompt}]
    result, started = AgentResult(), time.monotonic()
    with invoke_agent_span(agent_name, messages) as agent_span:
        for turn in range(1, max_turns + 1):
            result.turns = turn
            # Chat span closes before tools run: chat/execute_tool are siblings.
            with chat_span(agent_name, model, provider, messages, TOOL_DEFINITIONS) as span:
                response = client.chat.completions.create(
                    model=model, messages=messages, tools=TOOL_DEFINITIONS,
                    tool_choice="auto", temperature=0.0)
                result.add_tokens(*record_chat_response(span, response))
            message = response.choices[0].message
            assistant = _assistant_dict(message)
            messages.append(assistant)
            if not assistant["tool_calls"]:
                result.final_text, result.finished = assistant["content"] or "", True
                break
            for tc in assistant["tool_calls"]:
                result.tool_calls += 1
                name, raw_args = tc["function"]["name"], tc["function"]["arguments"]
                try: args_for_span = json.loads(raw_args or "{}")
                except (TypeError, ValueError): args_for_span = {"_raw_arguments": raw_args}
                with execute_tool_span(agent_name, name,
                                       TOOL_DESCRIPTIONS.get(name, ""), args_for_span) as span:
                    try:
                        output = tools.dispatch(name, raw_args)
                        record_tool_result(span, output)
                    except Exception as exc:  # ERROR span; raw error text feeds the model
                        mark_span_error(span, exc); result.tool_errors += 1
                        output = f"Error: {type(exc).__name__}: {exc}"
                        record_tool_result(span, output)
                messages.append({"role": "tool", "tool_call_id": tc["id"], "content": output})
        if result.final_text:
            agent_span.set_attribute("gen_ai.output.messages", json.dumps(
                [{"role": "assistant", "parts": [{"type": "text", "content": result.final_text}]}]))
    result.latency_s = round(time.monotonic() - started, 3)
    return result
