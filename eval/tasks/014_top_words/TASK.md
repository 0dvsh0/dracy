# Task 014 — top_words
Fix `top_words(text, k)` in `wordfreq.py`:
- Words are whitespace-separated tokens, lowercased, with surrounding punctuation `.,!?'";` stripped from both ends. Empty tokens ignored.
- Return up to `k` `(word, count)` tuples sorted by count DESC, then word ASC. `k <= 0` -> `[]`.
