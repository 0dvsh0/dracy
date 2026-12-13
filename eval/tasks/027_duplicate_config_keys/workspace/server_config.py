"""Service settings."""

FRONTEND = {
    "host": "localhost",
    "timeout": 30,
    "retries": 2,
}

BACKEND = {
    "host": "db.internal",
    "timeout": 30,
    "retries": 2,
}


def get_timeout(service):
    settings = {"frontend": FRONTEND, "backend": BACKEND}
    return settings[service]["timeout"]
