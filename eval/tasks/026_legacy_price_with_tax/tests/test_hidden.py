from legacy_calc import item_count, price_with_tax


def test_tax_added():
    assert price_with_tax([100.0]) == 110.0
    assert price_with_tax([50.0, 50.0]) == 110.0


def test_empty_is_free():
    assert price_with_tax([]) == 0.0


def test_fractional_rounding():
    assert price_with_tax([9.99]) == 10.99


def test_item_count_unchanged():
    assert item_count([]) == 0
    assert item_count(["a", "b"]) == 2
