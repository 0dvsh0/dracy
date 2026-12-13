from password import password_strength_score


def test_smoke_empty():
    assert password_strength_score("") == 0


def test_smoke_strong():
    assert password_strength_score("Abcdef1!") == 4
