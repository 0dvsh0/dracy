from wordfreq import top_words


def test_counts_and_descending_order():
    assert top_words("a a a b b c", 3) == [("a", 3), ("b", 2), ("c", 1)]


def test_ties_broken_alphabetically():
    assert top_words("b a a b c", 3) == [("a", 2), ("b", 2), ("c", 1)]


def test_case_and_punctuation_normalised():
    assert top_words("Hello, hello! HELLO?", 5) == [("hello", 3)]


def test_k_larger_than_vocabulary():
    assert top_words("one two", 10) == [("one", 1), ("two", 1)]


def test_nonpositive_k_and_empty_text():
    assert top_words("a b", 0) == []
    assert top_words("a b", -2) == []
    assert top_words("", 3) == []
    assert top_words("... !!!", 3) == []
