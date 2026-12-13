from legacy_calc import item_count, price_with_tax


def test_smoke_item_count():
    assert item_count([1, 2, 3]) == 3


def test_smoke_tax_applied():
    assert price_with_tax([100.0]) == 110.0
