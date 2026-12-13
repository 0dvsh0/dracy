import json

from config import load_settings


def test_smoke_defaults(tmp_path):
    result = load_settings()
    assert result["timeout"] == 30


def test_smoke_override(tmp_path):
    assert load_settings(overrides={"debug": True})["debug"] is True
