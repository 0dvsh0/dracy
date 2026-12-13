from clamp import clamp


def test_below_returns_lo():
    assert clamp(-5, 0, 10) == 0


def test_above_returns_hi():
    assert clamp(99, 0, 10) == 10


def test_inside_unchanged():
    assert clamp(5, 0, 10) == 5


def test_exact_boundaries():
    assert clamp(0, 0, 10) == 0
    assert clamp(10, 0, 10) == 10


def test_negative_range():
    assert clamp(-99, -10, -1) == -10
    assert clamp(0, -10, -1) == -1


def test_floats_and_equal_bounds():
    assert clamp(2.5, 0.0, 2.0) == 2.0
    assert clamp(7, 3, 3) == 3
