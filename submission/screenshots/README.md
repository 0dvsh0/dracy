# Sentry screenshots to capture (annotated callouts added in the post)

Filter every shot to the release named. Suggested frames:

1. `01-conversations-v1-retry-spiral.png` — AI Agents → **Conversations**,
   release `v1-baseline`: pick a task conversation with repeated tool calls;
   annotate growing per-turn input tokens / repeated identical tool call.
2. `02-tools-v1-broken-call.png` — **Tools** (or AI Spans filtered to
   `gen_ai.operation.type:tool`), release `v1-baseline`: a failed
   `execute_tool` span (status error). Annotate error + identical retry.
3. `03-ai-spans-waterfall-v1.png` — **Explore → Traces → AI Spans** waterfall
   for one v1 trace: annotate chat spans swelling as raw tool output is re-sent.
4. `04-overview-models-v1-vs-v2.png` — **Models** (or Agents Overview) for
   `muse-ember-1.1`, side-by-side per release, or the demo comparison table
   screenshot. Annotate total tokens per release from the real runs.

CLI equivalents used during the build (for verification, not publication):
`sentry agent-conversation list/view`, `sentry explore ... -F gen_ai.tool.name`,
`-F gen_ai.request.model`, `-F gen_ai.agent.name`.
