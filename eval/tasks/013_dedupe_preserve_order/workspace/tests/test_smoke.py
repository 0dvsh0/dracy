from dedupe import dedupe_preserve_order


def test_smoke_duplicates_removed():
    assert dedupe_preserve_order([1, 1, 2]) == [1, 2]


def test_smoke_order():
    assert dedupe_preserve_order([2, 2, 1]) == [2, 1]
