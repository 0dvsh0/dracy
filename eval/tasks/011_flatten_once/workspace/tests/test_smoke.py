from flatten import flatten_once


def test_smoke_one_level():
    assert flatten_once([[1, 2], 3]) == [1, 2, 3]


def test_smoke_scalars_kept():
    assert flatten_once([1, "ab", 2]) == [1, "ab", 2]
