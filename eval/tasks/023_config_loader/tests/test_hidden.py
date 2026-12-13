import json

from config import load_settings
from config.defaults import DEFAULTS


def test_defaults_values():
    assert load_settings() == {"timeout": 30, "retries": 3, "debug": False, "region": "eu"}


def test_file_beats_defaults(tmp_path):
    path = tmp_path / "settings.json"
    path.write_text(json.dumps({"timeout": 5, "extra": 1}))
    result = load_settings(path=str(path))
    assert result["timeout"] == 5
    assert result["extra"] == 1
    assert result["retries"] == 3


def test_overrides_beat_file(tmp_path):
    path = tmp_path / "settings.json"
    path.write_text(json.dumps({"timeout": 5}))
    result = load_settings(overrides={"timeout": 9}, path=str(path))
    assert result["timeout"] == 9


def test_result_is_copy():
    result = load_settings(overrides={"timeout": 1})
    result["timeout"] = 999
    assert DEFAULTS["timeout"] == 30
    assert load_settings()["timeout"] == 30
