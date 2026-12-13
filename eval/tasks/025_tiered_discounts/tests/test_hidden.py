from tiers import bronze_discount, gold_discount, platinum_discount, silver_discount


def test_bronze_five_percent():
    assert bronze_discount(200.0) == 10.0


def test_silver_ten_percent():
    assert silver_discount(200.0) == 20.0


def test_gold_fifteen_percent():
    assert gold_discount(200.0) == 30.0


def test_platinum_twenty_percent():
    assert platinum_discount(200.0) == 40.0


def test_rounding():
    assert gold_discount(99.99) == 15.0
    assert bronze_discount(0.0) == 0.0
