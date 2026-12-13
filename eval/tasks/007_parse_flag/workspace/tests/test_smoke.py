from flags import parse_flag


def test_smoke_true():
    assert parse_flag("true") is True


def test_smoke_false():
    assert parse_flag("false") is False
