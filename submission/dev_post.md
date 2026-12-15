---
title: "I Traced My Open-Weight Coding Agent with Sentry and Cut Token Waste by 26.5% — Even Though Nothing Was Failing"
published: false
tags: sentrychallenge, ai, python, opensource
canonical_url:
---

# I Traced My Open-Weight Coding Agent with Sentry and Cut Token Waste by 26.5% — Even Though Nothing Was Failing

[![Watch the 84-second demo — every scene built from real Sentry traces and the live explorer](screenshots/demo-sentry-style-hero.jpg)](https://github.com/0dvsh0/dracy/raw/master/submission/demo-90s.mp4)

**84-second demo video (1080p):** [download / watch the MP4](https://github.com/0dvsh0/dracy/raw/master/submission/demo-90s.mp4) · **Live zero-login demo:** https://0dvsh0.github.io/dracy/ · **Code:** https://github.com/0dvsh0/dracy

The strangest finding in this project is in the Tools tab: **0% failures.**
No exceptions, no red spans — and yet one conversation burned 80,535 tokens,
hit the turn cap, and never finished. Everything *passed*. Reproducing that
silence, explaining it from traces, and fixing only what the traces showed
cut average token waste per task by 26.5% (11,375 → 8,359) and p95 latency
by 75.7% (90.0s → 21.9s), on the same model and the same 27 tasks.

## Act 1 — The agent setup

The harness is deliberately boring: a ~100-line OpenAI-compatible tool loop
(`muse-ember-1.1` via Meta's API), four sandboxed tools (`list_files`,
`read_file`, `apply_edit`, `run_pytest`) operating on a *copy* of each task
workspace, and hidden `pytest` verifiers copied in only after the agent
stops. The v1 baseline mimics how production agents actually fail: raw tool
output goes straight back into history, failed results come back as plain
text, and nothing stops the model from repeating itself.

Sentry was the instrumentation from commit one. Each task is one
`gen_ai.invoke_agent` span with sibling `gen_ai.chat` and
`gen_ai.execute_tool` spans — chat closes *before* tools run, so model time
never includes tool time — all carrying `gen_ai.agent.name`:

```python
with invoke_agent_span(AGENT_NAME, messages):        # gen_ai.invoke_agent
    with chat_span(agent_name, model, provider, messages, tools):
        response = client.chat.completions.create(...)   # gen_ai.chat
    with execute_tool_span(agent_name, name, ...):       # gen_ai.execute_tool
        output = tools.dispatch(name, raw_args)
```

Before every task we call
`sentry_sdk.ai.set_conversation_id(f"{release}-{task_id}-{run_id}")` and
`sentry_sdk.set_user({"id": f"eval-{task_id}", "username": ...})`, so all
turns group into one replayable Conversation. Two releases run the identical
suite: `v1-baseline` (naive loop) and `v2-fixed` (changed only where v1
traces pointed).

## Act 2 — What Sentry exposed

### Conversations: the task that wouldn't end

![Conversations view for 012_retry_delay, v1: 15 turns, tokens climbing per turn](screenshots/sentry-012-v1-conversation-post.jpg)

Conversation `v1-baseline-012_retry_delay-cd22aa4a` is the smoking gun.
Turn 6 runs `run_pytest`: smoke tests pass. A sane agent stops. This one
announces it will "harden overflow handling," edits again, re-tests, switches
to `math.ldexp`, edits again — turns 7 through 15 are post-pass tinkering.
It hits `max_turns` **unfinished** (`finished=False` in the run export),
yet the hidden verifier passes, so from the outside: success.

The cost is in the AI Spans waterfall. Every turn re-sends the entire
history — task text, every previous edit diff, every test dump — so tokens
per LLM call climb from 965 to a 17K peak on call 12 (the timeline's rounded
display values; the exact run total is 80,535, including 38,811 output
tokens on this task alone). Total: **80,535 tokens, 230
seconds, for a six-line exponential-backoff function.** Median task in the
same run: 7,195 tokens. This one task is 26% of the entire baseline's token
spend.

### Tools: the silence itself

![Sentry Tools dashboard, project-wide across all runs: 454 tool calls, "No data to plot" for tool errors](screenshots/sentry-tools-dashboard.jpg)

*Sentry Tools dashboard (project-wide across all instrumented runs): 454 tool calls, zero tool errors. The v1 baseline alone accounts for 158 of those calls, also with 0 errors.*

![Agents overview with Tool Calls widget, all runs](screenshots/sentry-agents-list-post.jpg)

Across 158 v1 tool calls there was not one exception — three deliberately
ambiguous tasks (identical lines in four discount functions, a
tab-indented legacy file, duplicate config keys) all produced clean,
context-rich edits. The Tools tab faithfully reports 0/158 errors.

That's the bug worth writing about: **failure with no failure signal.**
A task that never concluded produced no error span. Failing results are
returned as ordinary tool output on `status=ok` spans. If you only watch
error rates, this agent looks perfectly healthy while one conversation
quietly burns a quarter of your token budget. The second-worst task tells
the compounding half of the story: `002_text_stats` (23,549 tokens, 90s)
re-reads a 23-case verbose suite and re-sends raw `pytest -vv` dumps every
turn. Nothing is "broken" — history policy is just expensive.

![Timeline waterfall for a v1 conversation showing chat spans growing as output accumulates](screenshots/sentry-012-v1-timeline-post.jpg)

Baseline aggregates (`v1-baseline`, 27 tasks): **27/27 passed**, 307,130
total tokens (avg 8,387 in / 2,988 out per task), p95 latency 90.0s.

One honest caveat: repeat runs aren't perfectly deterministic on this
endpoint (temperature 0 notwithstanding) — the first v1 run of
`002_text_stats` took 8 turns, the rerun 5 — so I report the clean 27-task
run files committed/summarized in the repo, not cherry-picked bests.

## Act 3 — The fix, mapped to traces

`agent_v2.py` changes four things, each traceable to a span above:

1. **Finish-on-pass + no-progress guard** (the 012 conversation): a passing
   `run_pytest` injects one harness message — finish now, don't harden —
   and repeating the identical read/list/test call with no successful edit
   in between is blocked on its third execution.
2. **Deterministic pruning + compaction** (the waterfall): tool results are
   capped head+tail with an omitted-character count before entering
   history; older tool messages are compacted past a fixed history budget.
3. **Structured tool errors** (the silent Tools tab): failures return
   `{status, error_type, message, hint}` with a taxonomy
   (`EDIT_NOT_FOUND`, `EDIT_AMBIGUOUS`, `PATH_ESCAPE`, `BAD_ARGUMENTS`, …)
   mirrored to span `error.type`; failing test results are signalled
   `TESTS_FAILED` instead of passing silently as `ok`.
4. **Retry circuit breaker**: the identical failing call is never executed
   a third time; three consecutive errors inject one "change strategy"
   message.

| Metric | v1-baseline | v2-fixed | Δ |
| --- | --- | --- | --- |
| Passed (hidden verifier) | 27/27 | 27/27 | — |
| Total tokens | 307,130 | 225,680 | −26.5% |
| Avg tokens / task | 11,375 | 8,359 | −26.5% |
| Avg output tokens / task | 2,988 | 1,121 | −62.5% |
| p95 latency / task | 90.0s | 21.9s | −75.7% |
| Avg turns / task | 5.59 | 5.26 | −5.9% |
| Tool calls (exceptions) | 158 (0) | 148 (0) | −10 calls |

![The Sentry-styled zero-login explorer showing 012_retry_delay v1 vs v2 with real verifier output](screenshots/demo-sentry-style-explorer.jpg)

Task 012 alone: 15 → 6 turns, 80,535 → 11,214 tokens (−86%), 230s → 22s —
and it *finished* this time. Note what didn't move: pass rate. It was
already 100%; the tasks were never too hard for the model. The waste was
never capability. It was loop policy — and loop policy is exactly what
traces expose best. The live zero-login explorer linked above lets you flip any task
between releases and inspect its scrubbed run record.

## Bonus checklist

- [x] **Conversations:** multi-turn runs grouped via
  `sentry_sdk.ai.set_conversation_id()` + `sentry_sdk.set_user()`
  (Act 2, Screenshot 1).
- [x] **Broken tool calls — the silent kind:** real failure isolated in
  the Tools/Conversations data: zero exception spans while a conversation
  spiraled to `max_turns` unfinished; v2 now signals failures with a
  structured taxonomy (Act 2, Screenshot 2).
- [x] **Wasted tokens:** token compounding from raw-output history,
  quantified per task in Models/AI Spans and cut 26.5% in v2
  (Act 3 table, Screenshot 4).

## Reproduce it

```bash
pip install -e .
# .env: SENTRY_DSN, LLM_BASE_URL, LLM_API_KEY, LLM_MODEL
python eval/run_eval.py --release v1-baseline --agent v1
python eval/run_eval.py --release v2-fixed --agent v2
python demo/build_demo.py
```

Fresh, minimal harness written for this challenge (core loop + tools +
telemetry ≈ 370 lines; the v2 loop adds ~190); no prior open-source code
adapted. If your agent's Tools tab looks suspiciously clean, open a
Conversation and check whether anything ever actually finished.
