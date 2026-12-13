"""Sandboxed repo tools. Paths escaping the workspace copy are rejected.

v1 is deliberately raw (CONTEXT §2): contents and `pytest -vv` output return
unfiltered; failures raise, and the agent loop records an ERROR tool span
and feeds the error text back to the model. No pruning — that is v2's job.
"""
import difflib
import json
import os
import subprocess
import sys
from pathlib import Path

_SKIP_DIRS = {"__pycache__", ".pytest_cache", ".git"}
PYTEST_TIMEOUT_S = 120
TOOL_DESCRIPTIONS = {
    "list_files": "List files in the workspace (relative paths).",
    "read_file": "Read a UTF-8 text file from the workspace.",
    "apply_edit": "Replace an exact, unique string in a file with new text.",
    "run_pytest": "Run the workspace test suite (pytest -vv) and return raw output.",
}


def _fn(name, properties, required):
    return {"type": "function", "function": {"name": name,
            "description": TOOL_DESCRIPTIONS[name],
            "parameters": {"type": "object", "properties": properties, "required": required}}}


TOOL_DEFINITIONS = [
    _fn("list_files", {"path": {"type": "string", "description": "Directory, default '.'"}}, []),
    _fn("read_file", {"path": {"type": "string", "description": "Workspace-relative path"}}, ["path"]),
    _fn("apply_edit", {"path": {"type": "string", "description": "Workspace-relative path"},
                       "old_str": {"type": "string", "description": "Exact text (must occur once)"},
                       "new_str": {"type": "string", "description": "Replacement text"}},
        ["path", "old_str", "new_str"]),
    _fn("run_pytest", {}, []),
]


class SandboxTools:
    """The 4 tools, strictly confined to one copied task workspace."""

    def __init__(self, workspace):
        self.root = Path(workspace).resolve()

    def _resolve(self, path="."):
        resolved = (Path(path) if Path(path).is_absolute() else self.root / path).resolve()
        if not resolved.is_relative_to(self.root):
            raise ValueError(f"path escapes sandbox: {path!r}")
        return resolved

    def list_files(self, path="."):
        base = self._resolve(path)
        if base.is_file(): return str(base.relative_to(self.root))
        if not base.is_dir(): raise FileNotFoundError(f"no such directory: {path}")
        lines = []
        for dirpath, dirnames, filenames in os.walk(base):
            dirnames[:] = sorted(d for d in dirnames if d not in _SKIP_DIRS)
            rel = Path(dirpath).relative_to(self.root)
            if rel != Path("."): lines.append(f"{rel}/")
            lines += [str(rel / f) for f in sorted(filenames)]
        return "\n".join(lines) if lines else "(empty workspace)"

    def read_file(self, path):
        target = self._resolve(path)
        if not target.exists(): raise FileNotFoundError(f"no such file: {path}")
        if target.is_dir(): raise IsADirectoryError(f"is a directory: {path}")
        return target.read_text(encoding="utf-8", errors="replace")

    def apply_edit(self, path, old_str, new_str):
        target = self._resolve(path)
        if not target.is_file(): raise FileNotFoundError(f"no such file: {path}")
        text = target.read_text(encoding="utf-8")
        count = text.count(old_str)
        if count != 1:
            raise ValueError(f"apply_edit expected exactly 1 occurrence of old_str in "
                             f"{path}, found {count}; re-read the file and be more specific")
        edited = text.replace(old_str, new_str, 1)
        target.write_text(edited, encoding="utf-8")
        diff = "".join(difflib.unified_diff(text.splitlines(keepends=True),
                                            edited.splitlines(keepends=True),
                                            fromfile=path, tofile=path))
        return f"Edited {path}:\n{diff}"

    def run_pytest(self):
        env = {**os.environ, "PYTHONPATH": str(self.root) + os.pathsep + os.environ.get("PYTHONPATH", "")}
        try:
            proc = subprocess.run([sys.executable, "-m", "pytest", "-vv", "-p", "no:cacheprovider"],
                                  cwd=self.root, env=env, capture_output=True, text=True,
                                  timeout=PYTEST_TIMEOUT_S)
            return f"exit_code={proc.returncode}\n--- stdout ---\n{proc.stdout}\n--- stderr ---\n{proc.stderr}"
        except subprocess.TimeoutExpired as exc:
            return f"run_pytest timed out after {PYTEST_TIMEOUT_S}s\n{exc.stdout or ''}\n{exc.stderr or ''}"

    def dispatch(self, name, arguments):
        """Run one tool call; `arguments` is the model's JSON string (or a dict)."""
        args = json.loads(arguments) if isinstance(arguments, str) else dict(arguments)
        handlers = {
            "list_files": lambda a: self.list_files(a.get("path", ".")),
            "read_file": lambda a: self.read_file(a["path"]),
            "apply_edit": lambda a: self.apply_edit(a["path"], a["old_str"], a["new_str"]),
            "run_pytest": lambda a: self.run_pytest(),
        }
        if name not in handlers: raise ValueError(f"unknown tool: {name}")
        return handlers[name](args)
