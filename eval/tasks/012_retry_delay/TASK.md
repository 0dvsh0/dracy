# Task 012 — retry_delay
Fix `retry_delay(attempt, base=1.0, cap=30.0)` in `backoff.py`: exponential delay `min(cap, base * 2**attempt)` for 0-based attempt. Negative attempt raises `ValueError`.
