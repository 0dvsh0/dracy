---
title: "I Traced My Open-Weight Coding Agent with Sentry and Cut Wasted Tokens by {{TOKEN_PCT}}%"
published: false
tags: sentrychallenge, ai, python, opensource
canonical_url:
---

# I Traced My Open-Weight Coding Agent with Sentry and Cut Wasted Tokens by {{TOKEN_PCT}}%

<!-- DEV Submission Template: hero demo video first, then live demo + repo links. -->

[90-SECOND DEMO VIDEO EMBED]

**Live zero-login demo:** [DEMO_URL] · **Code:** [REPO_URL]

That's the whole result up front: same open-weight model
(`muse-ember-1.1` via Meta's OpenAI-compatible API), same 24 deterministic
Python bug-fix tasks, two Sentry releases — and average tokens per task fell
from {{V1_AVG_TOKENS}} to {{V2_AVG_TOKENS}}. Every number in this post comes
from those two runs. Nothing was benchmarked on vibes.

## Act 1 — The agent setup (~15%)

A deliberately lean harness (<500 lines): an OpenAI-compatible tool loop with
four sandboxed tools (`list_files`, `read_file`, `apply_edit`, `run_pytest`)
working on a *copy* of each task workspace, verified afterwards by hidden
`pytest` suites the agent never sees. The baseline agent is intentionally
naive, the way production agents often are: raw tool output goes straight
back into history, failed tools return plain error text, and nothing stops
the model from repeating a failing call.

Sentry Agent Tracing is the instrumentation, not an afterthought. Each task
is one `gen_ai.invoke_agent` span (`Coding Agent v1`) with sibling
`gen_ai.chat` and `gen_ai.execute_tool` spans — chat closes before tools run —
all carrying `gen_ai.agent.name`:

```python
with invoke_agent_span(AGENT_NAME, messages):
    with chat_span(...):            # gen_ai.chat, tokens recorded here
        response = client.chat.completions.create(...)
    with execute_tool_span(...):    # gen_ai.execute_tool, sibling of chat
        output = tools.dispatch(name, raw_args)
```

Before each task: `sentry_sdk.ai.set_conversation_id(f"{release}-{task}-{run}")`
plus `sentry_sdk.set_user(...)`, so turns group into one Conversation. In the
v2 release the agent name becomes `Coding Agent v2`; everything else about
the task suite is byte-identical.

## Act 2 — What Sentry exposed (~50%)

**Conversations showed the spiral.** [SCREENSHOT 1: Conversations, annotated]
In conversation `{{EXAMPLE_CONV}}`, the agent fails an edit, receives raw
error text, and retries — while every `chat` span re-sends the full history.
Input tokens per turn climb from {{EXAMPLE_IN_START}} to
{{EXAMPLE_IN_END}} without the task getting any harder.

**Tools isolated the broken calls.** [SCREENSHOT 2: Tools, annotated]
{{TOOL_ERROR_SUMMARY}} In v1 the span records the arguments and a plain-text
failure; the model gets the same string back with no error *type*, so nothing
in the loop distinguishes "file doesn't exist" from "try again identically."
It retries.

**The AI Spans waterfall showed the compounding.** [SCREENSHOT 3: waterfall]
Each failing `run_pytest -vv` dump and full-file `read_file` result is
appended verbatim and re-billed on every subsequent turn. That's the wasted
tokens: not model verbosity — harness history policy.

Aggregate v1 (`v1-baseline`, 24 tasks): passed {{V1_PASSED}}/24, average
{{V1_AVG_TOKENS}} total tokens/task, p95 latency {{V1_P95}}s, tool error
rate {{V1_TOOL_ERR}} — all visible in AI Agents → Models/Tools for the release.

## Act 3 — The fix & before/after proof (~35%)

`agent_v2.py` changes *only* what those traces exposed:

1. **Structured tool errors.** Failures return
   `{status, error_type, message, hint}` with a low-cardinality taxonomy
   (`EDIT_NOT_FOUND`, `EDIT_AMBIGUOUS`, `PATH_ESCAPE`, `BAD_ARGUMENTS`, …)
   mirrored onto the span's `error.type`.
2. **Deterministic pruning + compaction.** Tool results are capped
   head+tail with an omitted-character count before entering history; older
   tool messages are compacted once history grows past a fixed budget.
3. **Retry circuit breaker.** The identical failing call is never executed a
   third time, and three consecutive errors inject one explicit
   "change strategy" message.

| Metric | v1-baseline | v2-fixed |
| --- | --- | --- |
|center| Pass rate | {{V1_PASS}} | {{V2_PASS}} |
| Avg tokens / task | {{V1_AVG_TOKENS}} | {{V2_AVG_TOKENS}} |
| p95 latency / task | {{V1_P95}}s | {{V2_P95}}s |
| Tool error rate | {{V1_TOOL_ERR}} | {{V2_TOOL_ERR}} |
| Avg turns / task | {{V1_TURNS}} | {{V2_TURNS}} |

[SCREENSHOT 4: Models/Overview, both releases]

The point isn't that v2 is clever. It's that I didn't guess the fixes — each
one maps to a span I can point at. The interactive explorer linked at the top
lets you flip any of the 24 tasks between releases and inspect the scrubbed
run records yourself.

## Bonus checklist

- [x] **Conversations:** multi-turn runs grouped via
  `sentry_sdk.ai.set_conversation_id()` + `sentry_sdk.set_user()` (Screenshot 1).
- [x] **Broken tool calls:** real tool failures isolated as ERROR
  `execute_tool` spans in Tools/AI Spans, then structured in v2 (Screenshot 2).
- [x] **Wasted tokens:** token compounding from raw tool-output history,
  measured in Models/AI Spans and cut in v2 (Screenshots 3–4 + table).

## Reproduce it

```bash
pip install -e .
# .env: SENTRY_DSN, LLM_BASE_URL, LLM_API_KEY, LLM_MODEL
python eval/run_eval.py --release v1-baseline --agent v1
python eval/run_eval.py --release v2-fixed --agent v2
python demo/build_demo.py
```

Fresh minimal harness written for this challenge; no prior open-source code
adapted. Built with Sentry Agent Tracing and `muse-ember-1.1`.
