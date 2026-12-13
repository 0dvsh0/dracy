from cart import cart_total


def test_empty_cart_is_free():
    assert cart_total([]) == 0.0


def test_single_item_no_discount():
    assert cart_total([(10.0, 2)]) == 20.0


def test_quantity_multiplies_price():
    assert cart_total([(2.50, 4), (1.00, 3)]) == 13.0


def test_no_discount_by_default():
    assert cart_total([(9.99, 1)]) == 9.99


def test_ten_percent_discount():
    assert cart_total([(100.0, 1)], discount_percent=10) == 90.0


def test_twenty_five_percent_discount_multi_item():
    assert cart_total([(40.0, 2), (20.0, 1)], discount_percent=25) == 75.0


def test_full_discount_is_free():
    assert cart_total([(50.0, 2)], discount_percent=100) == 0.0


def test_fractional_result_rounded_to_two_places():
    assert cart_total([(3.33, 3)], discount_percent=10) == 8.99


def test_zero_quantity_items_cost_nothing():
    assert cart_total([(10.0, 0), (5.0, 2)]) == 10.0
