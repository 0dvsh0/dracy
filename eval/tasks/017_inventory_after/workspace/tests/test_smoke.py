from inventory import inventory_after


def test_smoke_restock_and_sell():
    assert inventory_after(10, [("restock", 5), ("sell", 3)]) == 12


def test_smoke_sell_out():
    assert inventory_after(5, [("sell", 5)]) == 0
