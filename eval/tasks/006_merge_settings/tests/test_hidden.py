from settings import merge_settings


def test_override_wins():
    assert merge_settings({"a": 1, "b": 2}, {"b": 99}) == {"a": 1, "b": 99}


def test_new_keys_from_both_sides():
    assert merge_settings({"a": 1}, {"z": 26}) == {"a": 1, "z": 26}


def test_empty_inputs():
    assert merge_settings({}, {}) == {}
    assert merge_settings({"a": 1}, {}) == {"a": 1}
    assert merge_settings({}, {"a": 1}) == {"a": 1}


def test_inputs_not_mutated():
    defaults, overrides = {"a": 1}, {"a": 2, "b": 3}
    merge_settings(defaults, overrides)
    assert defaults == {"a": 1}
    assert overrides == {"a": 2, "b": 3}


def test_result_is_new_object():
    defaults = {"a": 1}
    result = merge_settings(defaults, {})
    result["a"] = 999
    assert defaults["a"] == 1
