"""Sentry Agent Tracing (SDK 3.x, manual spans).

Manual spans guarantee `gen_ai.agent.name` propagation and {role, parts}
messages on open-weight OpenAI-compatible endpoints (HF/vLLM/OpenRouter).
`default_integrations=False` prevents the auto OpenAI integration from also
emitting a duplicate chat span, which would double-count tokens.
Hierarchy: invoke_agent -> sibling chat / execute_tool spans (chat ends first).
Refs: https://docs.sentry.io/platforms/python/agent-tracing/manual-instrumentation/
"""
import json
import os
import sys
from contextlib import contextmanager
from pathlib import Path


def init_telemetry(release=None):
    """Init Sentry once; returns release (arg beats AGENT_RELEASE)."""
    import sentry_sdk
    from dotenv import load_dotenv

    load_dotenv(Path(__file__).resolve().parents[1] / ".env")
    release = release or os.getenv("AGENT_RELEASE", "v1-baseline")
    dsn = os.getenv("SENTRY_DSN") or None
    if not dsn:
        print("[telemetry] WARNING: SENTRY_DSN unset; spans will not reach Sentry.", file=sys.stderr)
    sentry_sdk.init(
        dsn=dsn, traces_sample_rate=1.0, release=release, environment="eval",
        data_collection={"gen_ai": {"inputs": True, "outputs": True}},
        default_integrations=False)
    return release


def set_conversation_id(conversation_id):
    """SDK 3.x: `sentry_sdk.ai.set_conversation_id` (no top-level alias)."""
    import sentry_sdk.ai
    sentry_sdk.ai.set_conversation_id(conversation_id)


def start_task_conversation(release, task_id, run_id):
    """Set conversation id + user before any AI call for a task run."""
    import sentry_sdk
    conversation_id = f"{release}-{task_id}-{run_id}"
    set_conversation_id(conversation_id)
    sentry_sdk.set_user({"id": f"eval-{task_id}", "username": f"bench-{task_id}"})
    return conversation_id


def to_sentry_messages(messages):
    """OpenAI messages -> (system_instructions, Sentry {role, parts} list)."""
    tool_names = {tc.get("id"): (tc.get("function") or {}).get("name")
                  for m in messages for tc in m.get("tool_calls") or []}
    system, out = [], []
    for m in messages:
        role = m.get("role", "user")
        if role == "system":
            system.append(str(m.get("content") or "")); continue
        if role == "tool":
            out.append({"role": "tool", "parts": [{"type": "tool_call_response",
                        "id": m.get("tool_call_id"),
                        "name": tool_names.get(m.get("tool_call_id")),
                        "content": str(m.get("content") or "")}]}); continue
        parts = [{"type": "text", "content": str(m["content"])}] if m.get("content") else []
        for tc in m.get("tool_calls") or []:
            fn = tc.get("function") or {}
            try: args = json.loads(fn.get("arguments") or "{}")
            except (TypeError, ValueError): args = fn.get("arguments")
            parts.append({"type": "tool_call", "id": tc.get("id"),
                          "name": fn.get("name"), "arguments": args})
        out.append({"role": role, "parts": parts or [{"type": "text", "content": ""}]})
    return "\n".join(p for p in system if p), out


def _assistant_sentry_message(message):
    parts = []
    if getattr(message, "reasoning_content", None):
        parts.append({"type": "reasoning", "content": str(message.reasoning_content)})
    if getattr(message, "content", None):
        parts.append({"type": "text", "content": str(message.content)})
    for tc in getattr(message, "tool_calls", None) or []:
        try: args = json.loads(tc.function.arguments or "{}")
        except (TypeError, ValueError, AttributeError): args = getattr(tc.function, "arguments", None)
        parts.append({"type": "tool_call", "id": tc.id, "name": tc.function.name, "arguments": args})
    return {"role": "assistant", "parts": parts or [{"type": "text", "content": ""}]}


def mark_span_error(span, exc):
    span.status = "error"
    span.set_attribute("error.type", type(exc).__name__)
    span.set_attribute("sentry.status.message", repr(exc))


@contextmanager
def invoke_agent_span(agent_name, messages):
    import sentry_sdk
    system, sentry_messages = to_sentry_messages(messages)
    attrs = {"sentry.op": "gen_ai.invoke_agent", "gen_ai.operation.name": "invoke_agent",
             "gen_ai.agent.name": agent_name,
             "gen_ai.input.messages": json.dumps(sentry_messages)}
    if system: attrs["gen_ai.system_instructions"] = system
    with sentry_sdk.start_span(name=f"invoke_agent {agent_name}", attributes=attrs) as span:
        yield span


@contextmanager
def chat_span(agent_name, model, provider, messages, tool_definitions):
    import sentry_sdk
    system, sentry_messages = to_sentry_messages(messages)
    attrs = {"sentry.op": "gen_ai.chat", "gen_ai.operation.name": "chat",
             "gen_ai.request.model": model, "gen_ai.provider.name": provider,
             "gen_ai.agent.name": agent_name,
             "gen_ai.input.messages": json.dumps(sentry_messages),
             "gen_ai.tool.definitions": json.dumps(tool_definitions)}
    if system: attrs["gen_ai.system_instructions"] = system
    with sentry_sdk.start_span(name=f"chat {model}", attributes=attrs) as span:
        try: yield span
        except Exception as exc: mark_span_error(span, exc); raise


def record_chat_response(span, response):
    """Set response model/tokens/output on a chat span; return (in, out) tokens."""
    choice = response.choices[0]
    span.set_attribute("gen_ai.response.model", getattr(response, "model", None) or "")
    if getattr(response, "id", None): span.set_attribute("gen_ai.response.id", response.id)
    span.set_attribute("gen_ai.response.finish_reasons", json.dumps([choice.finish_reason]))
    span.set_attribute("gen_ai.output.messages", json.dumps([_assistant_sentry_message(choice.message)]))
    usage = getattr(response, "usage", None)
    tokens_in = getattr(usage, "prompt_tokens", None) if usage else None
    tokens_out = getattr(usage, "completion_tokens", None) if usage else None
    if tokens_in is not None: span.set_attribute("gen_ai.usage.input_tokens", int(tokens_in))
    if tokens_out is not None: span.set_attribute("gen_ai.usage.output_tokens", int(tokens_out))
    if tokens_in is not None and tokens_out is not None:
        span.set_attribute("gen_ai.usage.total_tokens", int(tokens_in) + int(tokens_out))
    return tokens_in or 0, tokens_out or 0


@contextmanager
def execute_tool_span(agent_name, tool_name, description, arguments):
    import sentry_sdk
    args_json = json.dumps(arguments)
    attrs = {"sentry.op": "gen_ai.execute_tool", "gen_ai.operation.name": "execute_tool",
             "gen_ai.agent.name": agent_name, "gen_ai.tool.name": tool_name,
             "gen_ai.tool.description": description,
             # Current names; gen_ai.tool.input/output are deprecated aliases.
             "gen_ai.tool.call.arguments": args_json, "gen_ai.tool.input": args_json}
    with sentry_sdk.start_span(name=f"execute_tool {tool_name}", attributes=attrs) as span:
        yield span


def record_tool_result(span, result):
    span.set_attribute("gen_ai.tool.call.result", result)
    span.set_attribute("gen_ai.tool.output", result)


def flush_telemetry(timeout=10):
    import sentry_sdk
    sentry_sdk.flush(timeout=timeout)
