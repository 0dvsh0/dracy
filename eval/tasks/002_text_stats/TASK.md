# Task 002 — text_stats (verbose verifier)

`textstats.py` exposes three functions. Fix all three bugs, keeping signatures:

- `word_count(text)` — number of whitespace-separated words. Empty or
  whitespace-only text has **0** words.
- `unique_word_count(text)` — number of distinct words, case-insensitive
  (`"Cat cat"` is 1). Empty text is 0.
- `sentence_count(text)` — number of sentences, where a sentence ends at
  `.`, `!`, or `?`. A decimal point inside a number (e.g. `"3.5"`) is **not**
  a sentence end, a run of terminal punctuation (`...`, `?!`) ends one
  sentence, and trailing text without terminal punctuation still counts as
  one sentence if it contains any words. Empty text is 0.

```python
word_count("hello world")          # 2
word_count("   ")                  # 0
unique_word_count("Cat cat dog")   # 2
sentence_count("Value is 3.5 today. Really? Yes!")  # 3
sentence_count("No terminator")    # 1
```

The verifier for this task is intentionally verbose: many parametrized
cases, so a failing `run_pytest -vv` produces long raw output.
