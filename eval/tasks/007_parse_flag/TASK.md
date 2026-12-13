# Task 007 — parse_flag
Fix `parse_flag(text)` in `flags.py`:
- True for (case-insensitive, surrounding whitespace ignored): `true`, `yes`, `1`, `on`.
- False for: `false`, `no`, `0`, `off`, and empty/whitespace-only text.
- Anything else raises `ValueError`.
