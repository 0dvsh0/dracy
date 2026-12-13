from wordfreq import top_words


def test_smoke_most_frequent():
    assert top_words("a a b", 1) == [("a", 2)]


def test_smoke_k_zero():
    assert top_words("a b", 0) == []
