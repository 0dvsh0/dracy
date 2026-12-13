import pytest
from backoff import retry_delay


def test_exponential_growth():
    assert retry_delay(0) == 1.0
    assert retry_delay(1) == 2.0
    assert retry_delay(2) == 4.0
    assert retry_delay(3) == 8.0


def test_custom_base():
    assert retry_delay(2, base=0.5) == 2.0


def test_cap_applies():
    assert retry_delay(10) == 30.0
    assert retry_delay(5, cap=10.0) == 10.0


def test_negative_attempt_raises():
    with pytest.raises(ValueError):
        retry_delay(-1)
