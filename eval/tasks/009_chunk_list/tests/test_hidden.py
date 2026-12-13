import pytest
from chunks import chunk_list


def test_remainder_chunk_kept():
    assert chunk_list([1, 2, 3, 4, 5], 2) == [[1, 2], [3, 4], [5]]


def test_exact_multiple():
    assert chunk_list([1, 2, 3, 4], 2) == [[1, 2], [3, 4]]


def test_size_larger_than_input():
    assert chunk_list([1, 2], 10) == [[1, 2]]


def test_empty_input():
    assert chunk_list([], 3) == []


def test_size_one():
    assert chunk_list(["a", "b"], 1) == [["a"], ["b"]]


@pytest.mark.parametrize("bad", [0, -1, -10])
def test_invalid_size_raises(bad):
    with pytest.raises(ValueError):
        chunk_list([1, 2], bad)
