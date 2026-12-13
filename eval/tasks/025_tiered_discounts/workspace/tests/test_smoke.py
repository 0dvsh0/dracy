from tiers import bronze_discount, silver_discount


def test_smoke_silver():
    assert silver_discount(200.0) == 20.0


def test_smoke_bronze():
    assert bronze_discount(200.0) == 10.0
