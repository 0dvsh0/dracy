# Task 017 — inventory_after
Fix `inventory_after(initial, events)` in `inventory.py`. `events` are `(kind, qty)` tuples processed in order:
- `"restock"`: stock += qty. `"sell"`: stock -= qty but never below 0 (sell only what is available).
- Unknown kind raises `ValueError`; negative qty raises `ValueError`; negative initial raises `ValueError`.
Returns final stock (int).
