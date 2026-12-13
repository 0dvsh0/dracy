# 90-second demo — shot list & voiceover

Record: OBS/Loom. Windows: `Win+G` (Game Bar) or OBS. Show the live demo page
first (zero-login), then Sentry. Numbers in [brackets] come from
`eval/results/` full runs — fill from `demo/build_demo.py` output before recording.

| Time | Screen | Voiceover |
|---|---|---|
| 0:00–0:08 | Demo hero + KPI cards | "I traced my open-weight coding agent with Sentry across 24 deterministic bug-fix tasks. Same model, same tasks — the only thing that changed between runs was what the first run's traces taught me." |
| 0:08–0:20 | Sentry **Conversations**: one v1 task with a retry spiral | "In v1-baseline, each task is one Conversation. Here the agent fails the same edit, gets raw error text back, and re-sends the entire history — watch input tokens compound turn after turn." |
| 0:20–0:32 | Sentry **Tools**: failed `execute_tool` spans | "The Tools tab isolates the broken calls: failed edits with error spans. In v1, all the model learns is a free-form string, so it repeats the identical call." |
| 0:32–0:44 | Sentry **AI Spans waterfall** on that trace | "The waterfall shows why: chat, tool, chat, tool — and every chat now carries every previous raw `pytest -vv` dump. Latency and tokens grow because history grows." |
| 0:44–0:58 | Demo bars: avg tokens/task v1 vs v2 | "So v2 changed three things, each mapped to a trace above: structured tool errors, deterministic pruning of tool output, and a retry circuit breaker with history compaction." |
| 0:58–1:12 | Demo before/after table + explorer switching one task v1→v2 | "Same 24 tasks: pass rate [X% → Y%], average tokens per task [A → B], tool errors [C → D]. No new model, no bigger context — just fixes the traces demanded." |
| 1:12–1:30 | Sentry **Models** view both releases + back to demo link | "Models view confirms it independently: [A] to [B] total tokens for muse-ember-1.1. The full before/after explorer is linked below — zero login, nothing to install. Every trace I showed is reproducible with two commands in the repo." |

On-screen text per shot: keep to release names + one number. End card:
`v1-baseline vs v2-fixed · 24 tasks · repo + live demo links in the post`.
