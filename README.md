# Traced with Sentry: how I cut my coding agent's wasted tokens by 26.5%

An open-weight coding agent (`muse-ember-1.1` via Meta's OpenAI-compatible API)
evaluated on 27 deterministic Python bug-fix tasks, instrumented with
[Sentry Agent Tracing](https://docs.sentry.io/platforms/python/agent-tracing/)
in the `dport/dracy-agent` project. `CONTEXT.md` is the project brief.

**Live zero-login demo:** https://0dvsh0.github.io/dracy/

Same model, same 27 tasks, two Sentry releases — the only difference is the
agent loop:

| Metric | `v1-baseline` | `v2-fixed` |
| --- | --- | --- |
| Passed (hidden pytest verifier) | 27/27 | 27/27 |
| Total tokens (all tasks) | 307,130 | 225,680 |
| Avg tokens / task | 11,375 | 8,359 |
| Avg input / output tokens | 8,387 / 2,988 | 7,238 / 1,121 |
| p95 latency / task | 90.0s | 21.9s |
| Avg turns / task | 5.59 | 5.26 |
| Tool calls (exceptions) | 158 (0) | 148 (0) |

The v1 story is a *silent* failure: zero tool exceptions, yet task
`012_retry_delay` burned 80,535 tokens over 15 turns (hitting `max_turns`,
unfinished) tinkering after its tests already passed, and raw `pytest -vv`
dumps were re-sent in history every turn. v2 fixes only what those traces
showed: structured tool errors with a taxonomy, deterministic output
pruning + history compaction, a retry/stagnation circuit breaker, and
finish-on-pass guidance. Full comparison: `eval/results/comparison.json`,
interactive explorer above.

## Reproduce

```powershell
pip install -e .
Copy-Item .env.example .env   # SENTRY_DSN + LLM_BASE_URL / LLM_API_KEY / LLM_MODEL
python eval/run_eval.py --release v1-baseline --agent v1
python eval/run_eval.py --release v2-fixed --agent v2
python demo/build_demo.py     # regenerates demo/data.js from eval/results/
```

Each run copies a task workspace to a temp sandbox (the agent only ever sees
`workspace/` + `TASK.md`), then verifies with hidden tests copied in
afterwards. Metrics JSON lands in `eval/results/`.

## How tracing works

Manual spans (SDK 3.x manual instrumentation) in `src/telemetry.py`: one
`gen_ai.invoke_agent` per task, sibling `gen_ai.chat` / `gen_ai.execute_tool`
spans (chat closes before tools run), `gen_ai.agent.name` on all three,
tokens on chat spans, structured `error.type` on failed tool spans.
Conversations are grouped with `sentry_sdk.ai.set_conversation_id(...)` +
`sentry_sdk.set_user(...)`.

## Layout

```
src/telemetry.py   Sentry init, conversation/user helpers, span wrappers
src/tools.py       list_files / read_file / apply_edit / run_pytest (sandboxed)
src/agent_v1.py    naive baseline loop (raw output, no breaker)   ~100 LOC
src/agent_v2.py    trace-driven fixes only                        ~190 LOC
eval/run_eval.py   sandbox -> agent -> hidden pytest verifier
eval/tasks/        27 tasks (001-027)
demo/              zero-login before/after Trace & Eval Explorer (also in docs/ for Pages)
submission/        DEV post draft, 84s demo video + shot list, screenshots
```

Attribution: fresh minimal harness written for this challenge; no prior
open-source code adapted. Model: Muse Ember 1.1 (Meta Model API).
