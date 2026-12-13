from clamp import clamp


def test_smoke_inside():
    assert clamp(5, 0, 10) == 5


def test_smoke_above():
    assert clamp(99, 0, 10) == 10
