from anagrams import are_anagrams


def test_smoke_basic():
    assert are_anagrams("listen", "silent") is True


def test_smoke_different():
    assert are_anagrams("hello", "world") is False
