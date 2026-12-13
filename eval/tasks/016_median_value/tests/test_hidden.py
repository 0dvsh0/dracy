import pytest
from median import median_value


def test_odd_unsorted():
    assert median_value([3, 1, 2]) == 2.0
    assert median_value([9, 1, 5]) == 5.0


def test_even_count_averages_middle_two():
    assert median_value([4, 1, 3, 2]) == 2.5
    assert median_value([1, 2]) == 1.5


def test_negatives_and_floats():
    assert median_value([-5, 0, 5]) == 0.0
    assert median_value([1.5, 2.5]) == 2.0


def test_empty_raises():
    with pytest.raises(ValueError):
        median_value([])


def test_input_not_reordered():
    values = [3, 1, 2]
    median_value(values)
    assert values == [3, 1, 2]
