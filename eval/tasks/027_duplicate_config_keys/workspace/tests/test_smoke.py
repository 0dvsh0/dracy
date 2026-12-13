from server_config import get_timeout


def test_smoke_frontend_timeout():
    assert get_timeout("frontend") == 30


def test_smoke_backend_timeout():
    assert get_timeout("backend") == 60
