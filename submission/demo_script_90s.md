# 84-second demo — final shot list & voiceover

Rendered from `video/` (Remotion, 1920×1080, 30fps, 2512 frames = 83.73s,
H.264 + AAC, VO −14 LUFS, ambient bed ≈ −24 dB). Every figure on screen comes
from the committed run exports and real Sentry captures. Narration:
`en-US-AndrewNeural` at +22%.

| Time | Scene | On screen | Voiceover |
|---|---|---|---|
| 0:00–0:10.7 | 1 · Hook | Paper-bg Sentry-style hero; mascot; real task-012 card (15 calls, 80,535 tokens, 229.7s); "CALL 1: 965 · PEAK: 17K" | Every test passed. Zero errors. Yet one tiny function burned 80,535 tokens — a quarter of the budget. Same model, same 27 tasks, two releases. |
| 0:10.7–0:21.3 | 2 · The smoking gun | Sentry Conversations capture (v1, 15 LLM calls, 80K tokens, Errors 0); zoom to header stats, then to the post-pass hardening turns 7–15 and `finished: false` | Task 012: tests passed at turn six. Then nine more turns of hardening — hit the cap, unfinished. 80,535 tokens, 230 seconds. |
| 0:21.3–0:29.5 | 3 · The tools trap | Sentry Tools dashboard capture (project-wide all runs: 454 calls, zero errors); zoom to "No data to plot." and the 4 tools with 0 errors | The Tools dashboard stays silent: zero tool errors. A capped run never throws. Nothing turns red. Everything stays green. |
| 0:29.5–0:39.5 | 4 · The timeline staircase | Sentry timeline pan/zoom; animated `gen_ai.chat` per-call token chart from real rounded values: 965, 1K, 1.9K … 17K (call 12 peak), 4.9K, 12K, 6.4K; ≈17.6x jump pill | The timeline shows why. Every turn resends full history, so calls balloon — 965 tokens up to 17,000. History policy, not verbosity. |
| 0:39.5–0:48.1 | 5 · The fix | Four animated fix cards landing in a 2×2 grid: finish on pass; no-progress breaker; deterministic output pruning; real error spans | V2 fixed only what the traces proved: finish on pass, a no-progress circuit breaker, deterministic output pruning, and real error spans. |
| 0:48.1–0:59.7 | 6 · V2 proof | Sentry Conversations capture (v2, 6 calls, 11K tokens, Errors 0); zoom to the harness hint ("run_pytest passes. Finish now…"); then before/after board: 15→6 turns, 80,535→11,214 tokens (−86.1%), 229.7s→21.9s (−90.5%), status flips to FINISHED · VERIFIER PASS | Same task on v2: turns drop from 15 to 6. Tokens fall to 11,214 — down 86 percent. Latency drops to 22 seconds. And this time, it finished. |
| 0:59.7–1:10.6 | 7a · Totals | Three reveal rows on paper: Total Tokens 307,130→225,680 (−26.5%); p95 Latency 90.0s→21.9s (−75.7%); Pass Rate Held 100% (27/27→27/27, 0% regression) | Across 27 tasks, tokens fell from 307,130 to 225,680 — down 26.5 percent. P95 latency dropped from 90 seconds to 22 — down 75.7 percent. Pass rate held at 100 percent. |
| 1:10.6–1:20.0 | 7b · Live demo | Tilted browser window showing the real Sentry-styled, zero-login explorer (`0dvsh0.github.io/dracy`); scrolls to the per-task before/after cards; "0 LOGIN" burst and note | Try the zero-login explorer — and if your Tools tab is green, check whether your agent finished. |
| 1:20.0–1:23.7 | 7c · Closing card | Charcoal Sentry-login-style card: same open-weight model, ~190-line trace-driven agent, repo + live demo URLs, mascot | (music tail; no narration) |

## Honesty notes (figures corrected to the real exports/captures)

- Runtime is **83.73s** (2512 frames at 30fps), not a literal 90s.
- The Tools dashboard capture is **project-wide across all runs**: 454 tool
  calls, 0 errors. The v1-baseline run alone has **158 tool calls, 0 errors**.
- Per-call token values (`17K`, `6.4K`, etc.) are the **rounded values shown
  in Sentry**. The on-screen chart labels use `17K`/`6.4K`, never `17,000` or
  `6,400`; the spoken "17,000" is the voice form of 17K. Exact totals
  (80,535; 11,214; 307,130; 225,680) come from the committed run JSON.
- The peak jump is shown as **`≈17.6x`** (17K / 965 is approximate).
- v2 export latency is **21.858s**; the video rounds to **21.9s** (the v2
  timeline screenshot shows a 22.24s span, and the VO says "22 seconds").
- Task 012 v1 exported wall-clock is **229.72s**; on-screen shows **229.7s**
  and VO says "230 seconds".
