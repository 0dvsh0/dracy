# Task 019 — csv_to_records
Fix `csv_to_records(text)` in `csvrecords.py`:
- First non-empty line is the header (comma-separated, fields stripped).
- Each later non-empty line becomes a dict mapping header -> stripped string value.
- Short rows are padded with `""` for missing trailing fields; extra fields beyond the header are ignored.
- Header-only (or empty) input -> `[]`.
