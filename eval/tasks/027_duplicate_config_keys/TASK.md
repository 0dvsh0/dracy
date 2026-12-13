# Task 027 — duplicate_config_keys
`server_config.py` defines `FRONTEND` and `BACKEND` setting dicts plus `get_timeout(service)`.
Required: frontend timeout stays 30, **backend timeout must be 60**. Every other value stays exactly as it is. `get_timeout("backend")` / `get_timeout("frontend")` return the respective timeouts.
