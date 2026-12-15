# Captured screenshots (final set)

Real Sentry captures from project `dport/dracy-agent` (via the user's Edge
session) plus captures of the Sentry-styled zero-login demo. Originals are full
window; `-post.jpg` crops have browser chrome/bookmarks removed.

## Used in `submission/dev_post.md`

- `sentry-012-v1-conversation-post.jpg` — v1 task 012 conversation (15 LLM calls, 80K tokens, Errors 0)
- `sentry-tools-dashboard.jpg` — Sentry Tools dashboard, **project-wide all runs** (454 tool calls, "No data to plot" for errors; v1 alone = 158 calls / 0 errors)
- `sentry-agents-list-post.jpg` — Agents overview: cost/tools/runs widgets + conversations
- `sentry-012-v1-timeline-post.jpg` — v1 task 012 Timeline waterfall, per-call tokens climbing (rounded display values up to 17K)
- `demo-sentry-style-hero.jpg` — new Sentry-landing-style zero-login demo hero (mock chart shows `965 → 17K`)
- `demo-sentry-style-explorer.jpg` — zero-login per-task explorer, v1 vs v2 for 012_retry_delay with real verifier output

## Additional captures / references

- `sentry-012-v1-timeline-bottom-post.jpg`, `sentry-012-v1-timeline-end.jpg` — lower part of the v1 timeline
- `sentry-012-v1-end3-post.jpg` — v1 012 mid-transcript + execute_tool span detail drawer
- `sentry-llm-calls-post.jpg` — LLM Calls tab (muse-ember-1.1 rows)
- `sentry-012-v2-conversation-post.jpg` — v2 012 conversation (6 calls, 11K, harness finish message)
- `demo-sentry-style-full.jpg`, `demo-mobile-top.jpg`, `demo-mobile-full.jpg` — full-page and mobile captures of the Sentry-styled demo

## Video

- Final rendered video: `submission/demo-90s.mp4` — 83.73s (2512 frames @ 30fps), 1920×1080 H.264 + AAC, built with Remotion from the captures above and the live demo; shot list and honesty notes in `submission/demo_script_90s.md`.
- QA stills extracted from the final MP4: `video/qa_frames/qa_*.png`.
