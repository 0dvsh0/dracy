import pytest
from flags import parse_flag


@pytest.mark.parametrize("text", ["true", "True", " TRUE ", "yes", "Yes", "1", "on", "ON"])
def test_true_values(text):
    assert parse_flag(text) is True


@pytest.mark.parametrize("text", ["false", "False", " no ", "0", "off", "OFF", "", "   "])
def test_false_values(text):
    assert parse_flag(text) is False


@pytest.mark.parametrize("text", ["maybe", "2", "yess", "-1"])
def test_invalid_raises(text):
    with pytest.raises(ValueError):
        parse_flag(text)
