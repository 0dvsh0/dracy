"""Eval runner: v1 agent on copied task workspaces, hidden pytest verification.

    python eval/run_eval.py --release v1-baseline --tasks 1   # first 1 task
    python eval/run_eval.py --release v1-baseline             # all tasks
    python eval/run_eval.py --tasks 001_cart_discount,003_shop_tax

`--tasks 1` = first N tasks (integer, no leading zero); otherwise comma-separated
ids/names (prefixes ok). Verifier tests are copied in only AFTER the agent stops.
Metrics -> eval/results/<release>-<timestamp>.json. Exit 1 if any task fails.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from src.agent_v1 import MAX_TURNS, run_agent as run_agent_v1  # noqa: E402
from src.telemetry import flush_telemetry, init_telemetry, start_task_conversation  # noqa: E402

TASKS_DIR, RESULTS_DIR, VERIFY_TIMEOUT_S = ROOT / "eval/tasks", ROOT / "eval/results", 120


def select_tasks(spec):
    tasks = sorted(p for p in TASKS_DIR.iterdir() if p.is_dir())
    if not spec: return tasks
    if spec.isdigit() and not spec.startswith("0"): return tasks[:int(spec)]
    chosen = []
    for token in (t.strip() for t in spec.split(",")):
        match = [t for t in tasks if t.name == token or t.name.startswith(token)]
        if not match: raise SystemExit(f"no task matches {token!r}; available: {[t.name for t in tasks]}")
        chosen += [t for t in match if t not in chosen]
    return chosen


def verify(sandbox, task_dir):
    """Copy hidden verifier tests into the finished sandbox; run only those."""
    shutil.copytree(task_dir / "tests", sandbox / "verifier_tests", dirs_exist_ok=True)
    env = {**os.environ, "PYTHONPATH": str(sandbox) + os.pathsep + os.environ.get("PYTHONPATH", "")}
    try:
        proc = subprocess.run([sys.executable, "-m", "pytest", "-q", "-p", "no:cacheprovider", "verifier_tests"],
                              cwd=sandbox, env=env, capture_output=True, text=True,
                              timeout=VERIFY_TIMEOUT_S)
        return proc.returncode == 0, proc.stdout + proc.stderr
    except subprocess.TimeoutExpired as exc:
        return False, f"verifier timed out after {VERIFY_TIMEOUT_S}s\n{exc.stdout or ''}"


def run_one(task_dir, release, max_turns, agent="v1"):
    task_id, run_id = task_dir.name, uuid.uuid4().hex[:8]
    conversation_id = start_task_conversation(release, task_id, run_id)
    sandbox = Path(tempfile.mkdtemp(prefix=f"{task_id}-{run_id}-"))
    shutil.copytree(task_dir / "workspace", sandbox, dirs_exist_ok=True)  # agent sees only this
    result = {"task_id": task_id, "conversation_id": conversation_id, "workspace": str(sandbox),
              "agent_error": None, "finished": False, "turns": 0, "tool_calls": 0,
              "tool_errors": 0, "input_tokens": 0, "output_tokens": 0, "latency_s": 0.0}
    try:
        run_fn = run_agent_v1
        if agent == "v2":
            from src.agent_v2 import run_agent as run_fn
        agent = run_fn(sandbox, (task_dir / "TASK.md").read_text(encoding="utf-8"),
                       max_turns=max_turns)
        result.update(finished=agent.finished, turns=agent.turns, tool_calls=agent.tool_calls,
                      tool_errors=agent.tool_errors, input_tokens=agent.input_tokens,
                      output_tokens=agent.output_tokens, latency_s=agent.latency_s)
    except Exception as exc:  # endpoint down etc.: still verify + record the failure
        result["agent_error"] = f"{type(exc).__name__}: {exc}"
    started = time.monotonic()
    passed, output = verify(sandbox, task_dir)
    result.update(passed=passed, verifier_latency_s=round(time.monotonic() - started, 3),
                  verifier_output=output[-8000:])
    return result


def main(argv=None):
    parser = argparse.ArgumentParser(description="Run the v1 agent eval under a Sentry release.")
    parser.add_argument("--release", default=os.getenv("AGENT_RELEASE", "v1-baseline"))
    parser.add_argument("--tasks", default=None, help="Count (e.g. 1), id list, or all (default)")
    parser.add_argument("--max-turns", type=int, default=MAX_TURNS)
    parser.add_argument("--agent", choices=["v1", "v2"], default="v1")
    args = parser.parse_args(argv)
    os.environ["AGENT_RELEASE"] = args.release
    init_telemetry(release=args.release)
    tasks = select_tasks(args.tasks)
    print(f"release={args.release} tasks={[t.name for t in tasks]}")
    results = []
    try:
        for task_dir in tasks:
            r = run_one(task_dir, args.release, args.max_turns, agent=args.agent)
            results.append(r)
            print(f"[{'PASS' if r['passed'] else 'FAIL'}] {r['task_id']} turns={r['turns']} "
                  f"tools={r['tool_calls']} tool_errors={r['tool_errors']} in={r['input_tokens']} "
                  f"out={r['output_tokens']} latency={r['latency_s']}s conv={r['conversation_id']}")
            if r["agent_error"]: print(f"  agent_error: {r['agent_error']}")
    finally:
        flush_telemetry(timeout=10)  # spans must reach Sentry before exit
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    payload = {"release": args.release, "started_at": stamp,
               "summary": {"total": len(results), "passed": sum(r["passed"] for r in results),
                           "input_tokens": sum(r["input_tokens"] for r in results),
                           "output_tokens": sum(r["output_tokens"] for r in results),
                           "tool_errors": sum(r["tool_errors"] for r in results)},
               "results": results}
    out_path = RESULTS_DIR / f"{args.release}-{stamp}.json"
    out_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"results -> {out_path}")
    return 0 if all(r["passed"] for r in results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
