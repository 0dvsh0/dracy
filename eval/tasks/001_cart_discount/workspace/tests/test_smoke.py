from cart import cart_total


def test_smoke_empty_cart():
    assert cart_total([]) == 0.0


def test_smoke_single_item():
    assert cart_total([(10.0, 2)]) == 20.0


def test_smoke_discount():
    assert cart_total([(100.0, 1)], discount_percent=10) == 90.0
