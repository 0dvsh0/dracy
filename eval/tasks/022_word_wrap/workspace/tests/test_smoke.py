from wrap import word_wrap


def test_smoke_fits_on_one_line():
    assert word_wrap("hello world", 20) == "hello world"


def test_smoke_wraps():
    assert word_wrap("hello world", 5) == "hello\nworld"
