# Task 015 — extract_hostname
Fix `extract_hostname(url)` in `urlhost.py`: return the lowercase hostname only (no userinfo, port, path, query). Must handle inputs with or without a scheme:
`https://User@Example.COM:8443/p?q=1` -> `example.com`; `example.com/path` -> `example.com`; `localhost:8000/x` -> `localhost`.
