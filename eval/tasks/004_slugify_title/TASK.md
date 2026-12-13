# Task 004 — slugify_title
Fix `slugify(text)` in `slugify.py`:
- Lowercase the text, replace every run of non-alphanumeric characters with a single `-`, strip leading/trailing `-`.
- `slugify("Hello, World!") == "hello-world"`, `slugify("  A  B__C ") == "a-b-c"`, empty/whitespace-only -> `""`.
