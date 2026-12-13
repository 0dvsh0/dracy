# Captured screenshots (final set, captured via the user's Edge session)

Originals (full window) and `-post.jpg` crops (browser chrome/bookmarks removed):

- `sentry-agents-list-post.jpg` — Agents overview: cost/tools/runs widgets + conversations
- `sentry-012-v1-conversation-post.jpg` — v1 012 conversation (15 calls, 80K tokens, Errors 0)
- `sentry-012-v1-timeline-post.jpg` — v1 012 Timeline waterfall, per-turn tokens climbing
- `sentry-012-v1-end3-post.jpg` — v1 012 mid-transcript + execute_tool span detail drawer
- `sentry-llm-calls-post.jpg` — LLM Calls tab (muse-ember-1.1 rows)
- `sentry-012-v2-conversation-post.jpg` — v2 012 conversation (6 calls, 11K, harness finish message)
- `demo-hero-kpis.jpg`, `demo-bars-table.jpg`, `demo-explorer-012.jpg` — live demo captures
- Recorded walkthrough: `submission/demo-90s.mp4` (96.7s, assembled from the captures above)

# Sentry screenshots to capture (annotated callouts added in the post)

Filter every shot to the release named. Suggested frames:

1. `01-conversations-v1-retry-spiral.png` — AI Agents → **Conversations**,
   open `v1-baseline-012_retry_delay-cd22aa4a` (15 turns, 80,535 tokens):
   annotate turn 6 passing tests, then turns 7–15 tinkering; per-turn tokens climbing.
2. `02-tools-v1-broken-call.png` — **Tools**, release `v1-baseline`:
   the aggregate (158 calls, 0% failure) IS the shot — annotate "zero errors
   while conversation 012 never finished"; optionally add the v2 conversation
   `v2-fixed-012_retry_delay-437a21ca` (6 turns, 11,214 tokens) beside it.
3. `03-ai-spans-waterfall-v1.png` — **Explore → Traces → AI Spans** waterfall
   for one v1 trace: annotate chat spans swelling as raw tool output is re-sent.
4. `04-overview-models-v1-vs-v2.png` — **Models**, filter `release:v1-baseline`
   then `release:v2-fixed` for `muse-ember-1.1` (note: the project also contains
   earlier smoke runs, so annotate from the committed run exports —
   307,130 vs 225,680 total tokens for the 27-task runs — or screenshot the
   live demo's table at https://0dvsh0.github.io/dracy/ instead).

CLI equivalents used during the build (for verification, not publication):
`sentry agent-conversation list/view`, `sentry explore ... -F gen_ai.tool.name`,
`-F gen_ai.request.model`, `-F gen_ai.agent.name`.
