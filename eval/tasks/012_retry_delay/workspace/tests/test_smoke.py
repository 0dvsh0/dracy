from backoff import retry_delay


def test_smoke_first_attempt():
    assert retry_delay(0) == 1.0


def test_smoke_cap():
    assert retry_delay(100) == 30.0
