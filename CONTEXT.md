# CONTEXT.md — Sentry Agent Tracing Challenge (Dec 2026)

## 1. Mission & Winning Criteria
- **Hackathon:** DEV × Sentry Agent Tracing Challenge (`https://dev.to/challenges/sentry-2026-12-02`)
- **Required Tag:** `#sentrychallenge` (must use the official DEV Submission Template)
- **Hard Deadline:** December 27, 2026 (11:59 PM PST)
- **Target Publish Date:** December 26, 2026 (24 hours early for buffer + reactions)
- **Judging Criteria (Equal Weight):**
  1. Meaningful use of Sentry Agent Tracing
  2. How clearly the traces are explained
  3. Originality and creativity
  *(Tie-breaker: highest positive reactions on the DEV post)*
- **Mandatory Bonus Checklist (MUST hit all 3):**
  - [ ] **Conversations:** Multi-turn runs grouped via `sentry_sdk.set_conversation_id()` + `sentry_sdk.set_user()`
  - [ ] **Broken tool calls:** Real tool failure / silent error isolated in Sentry's **Tools** tab & **AI Spans**
  - [ ] **Wasted tokens:** Real token bloat / retry loop exposed in **AI Agents Overview** & **AI Spans**, then fixed

---

## 2. Core Product & Story
Build a lean, reproducible **Open-Weight Autonomous Coding/Debugging Agent** (new minimal harness OR a slimmed-down, credited workflow from an existing repo) evaluated on a **deterministic 20–30 task benchmark suite** (real pass/fail unit tests inside an isolated sandbox).

**Sentry is the protagonist, not the harness.** The entire project exists to produce an indisputable, forensic **Before vs. After** trace story across two Sentry releases running the exact same task suite:

- **`release="v1-baseline"` (Naive Production Agent):**
  - Standard multi-turn OpenAI-compatible tool loop backed by an open-weight model (e.g., Qwen3 via Hugging Face Inference / vLLM / OpenRouter / LiteLLM).
  - Realistic, common engineering flaws (NOT fake synthetic `raise Exception("bug")` toys):
    - Tools return raw, unfiltered stdout/stderr/file dumps straight into message history.
    - No loop/retry circuit-breaker when a tool call fails or returns empty/malformed output.
    - Ambiguous tool schema or unhandled edge case (e.g., patch/edit or path resolution) that fails silently or triggers repeated retries.
- **`release="v2-fixed"` (Trace-Driven Fix):**
  - Every single fix must map 1-to-1 to a specific anomaly caught in Sentry's `v1-baseline` traces:
    - Structured tool error taxonomy + explicit error signaling on broken tool spans.
    - Deterministic output pruning / state-diff summaries to stop `gen_ai.usage.input_tokens` compounding.
    - Tool retry circuit-breaker + context compaction.
  - Re-run on the **exact same 20–30 tasks** to produce clean, apples-to-apples Sentry dashboard deltas (p95 latency, avg tokens/task, tool error rate, cost, deterministic pass rate).

---

## 3. Non-Negotiable Guardrails (Anti-Patterns to Reject)
Any coding agent or collaborator working on this repo MUST enforce these rules:
1. **No Engine Creep:** Keep the agent harness under ~500 lines of clean Python. Do not build custom multi-agent frameworks, custom observability backends, or sprawling multi-app systems.
2. **Traces First, Everything Else Second:** Do NOT build eval suites, fixes, or web demos until a 1-task smoke test successfully populates all 4 Sentry views (`Overview`, `Models`, `Tools`, `Conversations`).
3. **No Fabricated Numbers or Toy Bugs:** Every metric in the final post must come directly from real `v1-baseline` and `v2-fixed` runs visible in Sentry screenshots.
4. **Zero-Friction Judge Demo:** Judges will NOT clone repos, run local GPUs, or create accounts. We MUST ship:
   - A **90-second narrated demo video** embedded near the top of the DEV post.
   - A **zero-login public static web link** (GitHub Pages / Vercel) hosting an interactive before/after Trace & Eval Explorer built from scrubbed real run exports.
5. **5–7 Minute Post Cap:** The DEV article must be **1,000–1,400 words max**—a crisp 3-act detective story carried by 4 annotated Sentry screenshots and 1 comparison table.
6. **Outcome-First Title:** Lead with the concrete Sentry finding and delta number (e.g., *"I Traced My Open-Weight Coding Agent with Sentry and Cut Wasted Tokens by X%"*), never changelog jargon.
7. **Attribution:** If adapting any prior open-source code, credit it explicitly in both `README.md` and the DEV post.

---

## 4. Technical Stack & Sentry Instrumentation Spec
- **Language:** Python 3.11+ (agent harness + eval runner); lightweight static HTML/Next.js for the zero-login public demo page.
- **SDK:** `sentry-sdk>=3.0.0` (verify exact installed version against `https://docs.sentry.io/platforms/python/agent-tracing/`).
- **Model Provider:** Open-weight model via OpenAI-compatible client (e.g., Hugging Face Inference / vLLM / LiteLLM) so auto-instrumentation captures `gen_ai.chat` spans and token usage cleanly.

### Required Sentry Setup
- Initialize once with:
  - `dsn=os.environ["SENTRY_DSN"]`
  - `traces_sample_rate=1.0`
  - `release=os.environ["AGENT_RELEASE"]` (`"v1-baseline"` or `"v2-fixed"`)
  - `environment="eval"`
  - Prompt/response capture enabled (`data_collection={"gen_ai": {"inputs": True, "outputs": True}}` on SDK 3.x; check SDK docs if <3.0).
- **Conversations (Bonus #1):** Before every task run, call:
  - `sentry_sdk.set_conversation_id(f"{release}-{task_id}-{run_id}")`
  - `sentry_sdk.set_user({"id": f"eval-{task_id}", "username": f"bench-{task_id}"})`
- **Span Hierarchy (CRITICAL — follow exact nesting):**
  ```text
  invoke_agent <agent_name>         [op: gen_ai.invoke_agent]
  ├── chat <model_name>             [op: gen_ai.chat]          # end BEFORE executing tool
  ├── execute_tool <tool_name>      [op: gen_ai.execute_tool]  # sibling to chat, NOT nested inside it
  ├── chat <model_name>             [op: gen_ai.chat]
  └── ...
  ```
- **Required Span Attributes:**
  - `gen_ai.operation.name` (`invoke_agent`, `chat`, `execute_tool`)
  - `gen_ai.agent.name` (set on agent span AND child chat/tool spans so Sentry attributes usage per agent)
  - `gen_ai.request.model`, `gen_ai.response.model`, `gen_ai.provider.name`
  - `gen_ai.usage.input_tokens`, `gen_ai.usage.output_tokens`
  - `gen_ai.tool.name`, `gen_ai.tool.input`, `gen_ai.tool.output`
  - On tool failure: explicitly mark span status `ERROR` and set low-cardinality `error.type`.

---

## 5. Planned Repository Layout
```text
.
├── CONTEXT.md               # This file (single source of truth)
├── README.md                # Crisp setup, 1-command repro, attribution
├── pyproject.toml           # Pinned deps (sentry-sdk>=3.0.0, openai, pytest)
├── .env.example             # SENTRY_DSN, LLM_BASE_URL, LLM_API_KEY, LLM_MODEL, AGENT_RELEASE
├── src/
│   ├── telemetry.py         # Sentry init, conversation ID helpers, span wrappers
│   ├── tools.py             # Sandboxed repo tools (read_file, search_code, edit_file, run_tests)
│   ├── agent_v1.py          # Baseline naive agent loop (v1-baseline)
│   └── agent_v2.py          # Trace-driven fixed agent loop (v2-fixed)
├── eval/
│   ├── tasks/               # 20-30 self-contained deterministic Python bug-fix tasks + pytest verifiers
│   ├── run_eval.py          # Runs full suite under a given release, exports JSON metrics
│   └── results/             # Scrubbed v1 vs v2 summary JSONs & trace excerpts
├── demo/                    # Zero-login static web Trace & Eval Explorer (GitHub Pages / Vercel)
└── submission/
    ├── screenshots/         # 4 annotated Sentry screenshots (Overview, Spans, Tools, Conversations)
    ├── demo_script_90s.md   # Tight 90-second video voiceover + shot list
    └── dev_post.md          # Final DEV.to post (official template, 5-7 min read)
```

---

## 6. Milestone Schedule (Dec 12 – Dec 26, 2026)
- **Phase 1 (Dec 12 – Dec 14) — Instrumentation & Smoke Gate:**
  Scaffold repo, wire Sentry SDK + OpenAI-compatible open-weight model, build 4 sandbox tools + 3 starter tasks, run 1-task smoke test. **Gate:** Confirm traces appear cleanly in Sentry's *Overview, Models, Tools, and Conversations* views.
- **Phase 2 (Dec 15 – Dec 18) — Baseline Eval, Forensic Audit & Fix:**
  Expand suite to 20–30 deterministic tasks. Run `v1-baseline` completely. Inspect Sentry dashboards to document the top 2–3 real failure modes (broken tool calls + wasted tokens + latency spikes). Capture `v1` screenshots. Implement `agent_v2.py` fixing ONLY what Sentry revealed. Run `v2-fixed` on the exact same suite. Capture `v2` screenshots and delta table.
- **Phase 3 (Dec 19 – Dec 22) — Zero-Friction Demo & Visuals:**
  Build and deploy static `demo/` Trace & Eval Explorer (no login required). Annotate the 4 key Sentry screenshots with clear callouts. Record a crisp 90-second narrated demo video.
- **Phase 4 (Dec 23 – Dec 25) — Write & Cut:**
  Draft `submission/dev_post.md` using DEV's official template. Edit ruthlessly to 1,000–1,400 words (5–7 min read). Verify `#sentrychallenge`, Bonus section, working demo link, video playback, and clean attribution.
- **Phase 5 (Dec 26) — Publish:**
  Publish 24 hours before the Dec 27 cutoff and engage thoughtfully with any community comments.

---

## 7. DEV Post Blueprint (`submission/dev_post.md`)
1. **Title:** Concrete Sentry finding + real metric delta.
2. **Hero:** 90-second embedded demo video + zero-login live demo link + GitHub repo link.
3. **Act 1 — The Agent Setup (~15%):** Model, 4 tools, deterministic verifier, 1 clean architecture diagram, exact Sentry SDK snippet (`set_conversation_id` + span hierarchy).
4. **Act 2 — What Sentry Exposed (~50%):**
   - Annotated **Conversations** screenshot (multi-turn retry spiral)
   - Annotated **Tools** screenshot (broken/flaky tool call)
   - Annotated **AI Spans Waterfall** screenshot (token bloat / latency bottleneck)
5. **Act 3 — The Fix & Before/After Proof (~35%):**
   - Targeted diffs in `v2-fixed` mapped directly to the traces
   - Side-by-side **AI Agents Overview** screenshot (`v1-baseline` vs `v2-fixed`)
   - 1 crisp comparison table (Pass Rate, Avg Tokens/Task, p95 Latency, Tool Error Rate, Cost)
6. **Bonus Section:** Explicitly check off **Conversations**, **broken tool calls**, and **wasted tokens** with direct links/references to the screenshots above.