from flatten import flatten_once


def test_flattens_one_level_only():
    assert flatten_once([[1, 2], 3, [4, [5]]]) == [1, 2, 3, 4, [5]]


def test_tuples_spread():
    assert flatten_once([(1, 2), 3]) == [1, 2, 3]


def test_strings_are_scalars():
    assert flatten_once([["ab"], "cd"]) == ["ab", "cd"]


def test_empty_and_flat():
    assert flatten_once([]) == []
    assert flatten_once([1, 2]) == [1, 2]
    assert flatten_once([[]]) == []


def test_deep_nesting_preserved_below_first_level():
    assert flatten_once([[[1, 2]]]) == [[1, 2]]
