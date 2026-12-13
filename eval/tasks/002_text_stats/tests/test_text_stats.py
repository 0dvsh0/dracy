import pytest

from textstats import sentence_count, unique_word_count, word_count


@pytest.mark.parametrize("text,expected", [
    ("", 0),
    ("   ", 0),
    ("hello", 1),
    ("hello world", 2),
    ("  spaced   out  words ", 3),
    ("one\ntwo\r\nthree\tfour", 4),
    ("a " * 40, 40),
])
def test_word_count(text, expected):
    assert word_count(text) == expected


@pytest.mark.parametrize("text,expected", [
    ("", 0),
    ("   ", 0),
    ("Cat cat", 1),
    ("Cat CAT dog Dog", 2),
    ("the quick brown fox jumps over the lazy dog", 8),
    ("repeat repeat repeat", 1),
])
def test_unique_word_count(text, expected):
    assert unique_word_count(text) == expected


@pytest.mark.parametrize("text,expected", [
    ("", 0),
    ("   ", 0),
    ("One sentence.", 1),
    ("Two. Sentences!", 2),
    ("Really? Yes! Maybe.", 3),
    ("Value is 3.5 today. Really? Yes!", 3),
    ("Version 1.2.3 shipped. Done.", 2),
    ("No terminator", 1),
    ("Trailing words after a full stop. And more", 2),
    ("Wait... what?!", 2),
])
def test_sentence_count(text, expected):
    assert sentence_count(text) == expected
