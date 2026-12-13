from intervals import merge_intervals


def test_touching_intervals_merge():
    assert merge_intervals([[1, 2], [2, 3]]) == [[1, 3]]


def test_unsorted_input():
    assert merge_intervals([[5, 7], [1, 3], [2, 4]]) == [[1, 4], [5, 7]]


def test_nested_interval_absorbed():
    assert merge_intervals([[1, 10], [2, 3]]) == [[1, 10]]


def test_chain_merging():
    assert merge_intervals([[1, 2], [2, 5], [4, 9]]) == [[1, 9]]


def test_empty():
    assert merge_intervals([]) == []
