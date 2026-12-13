from password import password_strength_score


def test_empty_and_short():
    assert password_strength_score("") == 0
    assert password_strength_score("abc") == 0


def test_length_only():
    assert password_strength_score("abcdefgh") == 1


def test_case_pair_point():
    assert password_strength_score("Abcdefgh") == 2  # length + mixed case


def test_digit_point():
    assert password_strength_score("abcd1234") == 2  # length + digit


def test_symbol_point_and_max():
    assert password_strength_score("Abcdef1!") == 4


def test_long_but_simple():
    assert password_strength_score("abcdefghijkl") == 1  # only the length point
