"""Build demo/data.js from the latest full v1/v2 result files in eval/results/.

Run after both eval runs:  python demo/build_demo.py
Aggregates use only non-scrubbed metrics (no prompts, keys, or DSNs).
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "eval/results"
OUT = ROOT / "demo/data.js"


def latest(release):
    best = None
    for path in RESULTS.glob(f"{release}-*.json"):
        data = json.loads(path.read_text(encoding="utf-8"))
        if best is None or data["summary"]["total"] > best["summary"]["total"]:
            best = data
    return best


def aggregate(data):
    if not data:
        return None
    rows = data["results"]
    lat = sorted(r["latency_s"] for r in rows)
    p95 = lat[min(len(lat) - 1, math.ceil(0.95 * len(lat)) - 1)] if lat else 0
    calls = sum(r["tool_calls"] for r in rows)
    errors = sum(r["tool_errors"] for r in rows)
    total_tokens = sum(r["input_tokens"] + r["output_tokens"] for r in rows)
    return {
        "total": len(rows), "passed": sum(r["passed"] for r in rows),
        "pass_rate": (sum(r["passed"] for r in rows) / len(rows)) if rows else 0,
        "total_tokens": total_tokens,
        "avg_total_tokens": round(total_tokens / len(rows)) if rows else 0,
        "input_tokens": sum(r["input_tokens"] for r in rows),
        "output_tokens": sum(r["output_tokens"] for r in rows),
        "p95_latency_s": p95,
        "avg_turns": round(sum(r["turns"] for r in rows) / len(rows), 2) if rows else 0,
        "tool_calls": calls, "tool_errors": errors,
        "tool_error_rate": (errors / calls) if calls else 0,
    }


def main():
    v1, v2 = latest("v1-baseline"), latest("v2-fixed")
    if not v1:
        raise SystemExit("no v1-baseline results found in eval/results/")
    tasks = {}
    for label, data in (("v1", v1), ("v2", v2)):
        for r in (data or {}).get("results", []):
            entry = tasks.setdefault(r["task_id"], {"task_id": r["task_id"]})
            entry[label] = {k: r.get(k) for k in
                            ("passed", "turns", "tool_calls", "tool_errors", "input_tokens",
                             "output_tokens", "latency_s", "conversation_id", "agent_error",
                             "verifier_output")}
    payload = {"aggregates": {"v1": aggregate(v1), "v2": aggregate(v2)},
               "tasks": [tasks[k] for k in sorted(tasks)]}
    OUT.write_text("window.DEMO_DATA = " + json.dumps(payload, indent=1) + ";\n", encoding="utf-8")
    a1, a2 = payload["aggregates"]["v1"], payload["aggregates"]["v2"]
    print(f"wrote {OUT}")
    print(f"v1: {a1['passed']}/{a1['total']} passed, avg tokens {a1['avg_total_tokens']}, p95 {a1['p95_latency_s']}s, tool errors {a1['tool_errors']}/{a1['tool_calls']}")
    if a2:
        print(f"v2: {a2['passed']}/{a2['total']} passed, avg tokens {a2['avg_total_tokens']}, p95 {a2['p95_latency_s']}s, tool errors {a2['tool_errors']}/{a2['tool_calls']}")


if __name__ == "__main__":
    main()
