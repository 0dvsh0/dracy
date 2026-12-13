from server_config import BACKEND, FRONTEND, get_timeout


def test_backend_timeout_is_60():
    assert get_timeout("backend") == 60
    assert BACKEND["timeout"] == 60


def test_frontend_timeout_unchanged():
    assert get_timeout("frontend") == 30
    assert FRONTEND["timeout"] == 30


def test_other_values_unchanged():
    assert FRONTEND == {"host": "localhost", "timeout": 30, "retries": 2}
    assert BACKEND["host"] == "db.internal"
    assert BACKEND["retries"] == 2
