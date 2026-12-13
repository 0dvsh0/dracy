from shop import TAX_RATE, checkout_total, discounted, subtotal


def test_tax_rate_is_ten_percent():
    assert TAX_RATE == 0.10


def test_subtotal_multiplies_quantities():
    assert subtotal([(10.0, 2), (5.0, 1)]) == 25.0


def test_discounted_applies_percentage_off():
    assert discounted(200.0, 25) == 150.0
    assert discounted(200.0, 0) == 200.0
    assert discounted(200.0, 100) == 0.0


def test_checkout_empty_cart():
    assert checkout_total([]) == 0.0


def test_checkout_no_discount_charges_tax_once():
    # 100 + 10% tax = 110
    assert checkout_total([(100.0, 1)]) == 110.0


def test_checkout_discount_applied_before_tax():
    # 200 - 50% = 100, + 10% tax on 100 = 110 (not 220 on original)
    assert checkout_total([(200.0, 1)], discount_percent=50) == 110.0


def test_checkout_multi_item_with_discount():
    # subtotal 80*2 + 40 = 200; discount 25% -> 150; tax 15 -> 165
    assert checkout_total([(80.0, 2), (40.0, 1)], discount_percent=25) == 165.0


def test_checkout_full_discount_is_free():
    assert checkout_total([(50.0, 3)], discount_percent=100) == 0.0


def test_checkout_rounds_to_two_places():
    # subtotal 9.99*3 = 29.97; no discount; tax 2.997 -> 32.97 (32.967 rounds to 32.97)
    assert checkout_total([(9.99, 3)]) == 32.97
