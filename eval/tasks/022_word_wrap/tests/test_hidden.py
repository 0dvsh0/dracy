import pytest
from wrap import word_wrap


def test_greedy_wrap():
    assert word_wrap("the quick brown fox", 10) == "the quick\nbrown fox"


def test_long_word_not_split():
    assert word_wrap("a supercalifragilistic day", 10) == "a\nsupercalifragilistic\nday"


def test_single_long_word():
    assert word_wrap("antidisestablishmentarianism", 5) == "antidisestablishmentarianism"


def test_empty_and_whitespace():
    assert word_wrap("", 10) == ""
    assert word_wrap("   ", 10) == ""


def test_invalid_width_raises():
    with pytest.raises(ValueError):
        word_wrap("hello", 0)


def test_extra_whitespace_collapsed():
    assert word_wrap("a   b\n c", 10) == "a b c"
