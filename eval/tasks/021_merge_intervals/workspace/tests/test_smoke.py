from intervals import merge_intervals


def test_smoke_overlapping():
    assert merge_intervals([[1, 3], [2, 4]]) == [[1, 4]]


def test_smoke_disjoint():
    assert merge_intervals([[1, 2], [5, 6]]) == [[1, 2], [5, 6]]
