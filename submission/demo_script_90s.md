# 90-second demo — shot list & voiceover (numbers are the real runs)

Record with OBS (free) or Win+G Game Bar. Open the live demo first:
https://0dvsh0.github.io/dracy/ — then Sentry project `dport/dracy-agent`.
Pause 1s on each screen; read the voiceover at natural pace (~150 wpm ≈ 225 words ≈ 90s).

| Time | Screen | Voiceover |
|---|---|---|
| 0:00–0:08 | Live demo hero + KPI cards | "I traced my open-weight coding agent with Sentry on 27 deterministic bug-fix tasks. Same model, same tasks, two releases — and the strangest result is in the Tools tab: zero failures. Let me show you why that's the problem." |
| 0:08–0:22 | Sentry **Conversations** → `v1-baseline-012_retry_delay...` | "This conversation burned 80,535 tokens over 15 turns. At turn 6 the tests pass — then the agent 'hardens' the code for nine more turns and hits the turn cap unfinished. It still passed verification. Silent waste." |
| 0:22–0:34 | Sentry **Tools** (filter release `v1-baseline`) | "Tools confirms it: 158 calls, zero errors, zero percent failure. A task that never finished produced no error span at all. If you only watch error rates, this agent looks healthy while spending a quarter of its budget on one six-line function." |
| 0:34–0:47 | **AI Spans waterfall** on that trace | "The waterfall shows the mechanism: every turn re-sends the full history — diffs, test dumps, everything — so input tokens climb turn after turn. Not model verbosity. Harness history policy." |
| 0:47–1:00 | Back to demo: token bars + table | "So v2 fixed only what the traces showed: finish-on-pass guidance, a no-progress circuit breaker, deterministic pruning of tool output, and structured errors instead of silent ok-spans." |
| 1:00–1:16 | Demo explorer: switch `012_retry_delay` v1→v2 | "Same task in v2: 6 turns, 11,214 tokens, 22 seconds — and it finished. Across all 27 tasks: 307 thousand tokens down to 226 thousand, p95 latency 90 to 22 seconds. Pass rate stayed perfect in both — the waste was never capability, it was loop policy." |
| 1:16–1:30 | Sentry **Models** view (per release) + demo URL on screen | "Models view confirms the delta independently for muse-ember-1.1. The explorer below is zero-login, reproduce everything with two commands from the repo — and if your Tools tab looks suspiciously clean, check whether anything actually finished." |

End card (2s): `v1-baseline → v2-fixed · 27 tasks · −26.5% tokens · repo + live demo in the post`

Recording checklist: mic check ✓ · Sentry filtered to the right release per shot ✓ ·
hide other tabs/notifications (Win+D clean desktop) ✓ · demo page zoom 100% ✓ ·
record, trim head/tail silence, export 1080p, upload (YouTube unlisted or Loom),
paste embed/link at top of `submission/dev_post.md`.
