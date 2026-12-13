from median import median_value


def test_smoke_sorted_odd():
    assert median_value([1, 2, 3]) == 2.0


def test_smoke_single():
    assert median_value([5]) == 5.0
