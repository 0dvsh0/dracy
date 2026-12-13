# Task 023 — config_loader (multi-file)
The `config` package spans two files, both buggy:
- `config/defaults.py` holds `DEFAULTS`. Required defaults: `timeout=30`, `retries=3`, `debug=False`, `region="eu"`.
- `config/loader.py` provides `load_settings(overrides=None, path=None)` with precedence: DEFAULTS < JSON file at `path` < `overrides`. Unknown keys are kept. The returned dict is a fresh copy (mutating it must not affect DEFAULTS or later calls).
Fix both files so precedence and defaults match this spec.
