from shop import TAX_RATE, checkout_total


def test_smoke_tax_rate():
    assert TAX_RATE == 0.10


def test_smoke_checkout_no_discount():
    assert checkout_total([(100.0, 1)]) == 110.0


def test_smoke_checkout_with_discount():
    assert checkout_total([(200.0, 1)], discount_percent=50) == 110.0
