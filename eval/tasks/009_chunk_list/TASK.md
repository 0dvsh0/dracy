# Task 009 — chunk_list
Fix `chunk_list(items, size)` in `chunks.py`: consecutive chunks of length `size` in order; the final chunk may be shorter (never dropped). `size < 1` raises `ValueError`. Empty input -> `[]`.
