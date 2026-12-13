from settings import merge_settings


def test_smoke_override_wins():
    assert merge_settings({"a": 1}, {"a": 2}) == {"a": 2}


def test_smoke_defaults_fill():
    assert merge_settings({"a": 1, "b": 2}, {}) == {"a": 1, "b": 2}
