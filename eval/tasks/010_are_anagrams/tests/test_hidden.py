from anagrams import are_anagrams


def test_basic_anagram():
    assert are_anagrams("listen", "silent") is True


def test_case_insensitive():
    assert are_anagrams("Listen", "SILENT") is True


def test_whitespace_ignored():
    assert are_anagrams("dormitory", "dirty room") is True
    assert are_anagrams("a b c", "cba") is True


def test_different_letters():
    assert are_anagrams("hello", "world") is False
    assert are_anagrams("aab", "abb") is False


def test_length_matters():
    assert are_anagrams("abc", "abcd") is False


def test_empty_and_whitespace():
    assert are_anagrams("", "") is True
    assert are_anagrams("  ", "") is True


def test_punctuation_counts():
    assert are_anagrams("a!b", "b!a") is True
    assert are_anagrams("a!b", "ab") is False
