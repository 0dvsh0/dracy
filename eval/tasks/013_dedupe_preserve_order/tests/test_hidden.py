from dedupe import dedupe_preserve_order


def test_first_occurrence_order_ints():
    assert dedupe_preserve_order([3, 1, 3, 2, 1]) == [3, 1, 2]


def test_strings():
    assert dedupe_preserve_order(["b", "a", "b", "c", "a"]) == ["b", "a", "c"]


def test_no_duplicates_and_empty():
    assert dedupe_preserve_order([1, 2, 3]) == [1, 2, 3]
    assert dedupe_preserve_order([]) == []


def test_all_same():
    assert dedupe_preserve_order([7, 7, 7]) == [7]
