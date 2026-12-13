# Task 022 — word_wrap
Fix `word_wrap(text, width)` in `wrap.py`:
- Greedy wrap on whitespace: pack words onto lines of at most `width` chars, joined by single spaces; output lines joined with `"\n"`.
- A single word longer than `width` stays intact on its own line (never split).
- `width < 1` raises `ValueError`. Empty/whitespace-only text -> `""`.
