import pytest
from inventory import inventory_after


def test_stock_never_below_zero():
    assert inventory_after(5, [("sell", 9)]) == 0
    assert inventory_after(0, [("sell", 3), ("restock", 2), ("sell", 5)]) == 0


def test_sequence():
    assert inventory_after(10, [("sell", 4), ("restock", 1), ("sell", 2)]) == 5


def test_empty_events():
    assert inventory_after(7, []) == 7


def test_unknown_event_raises():
    with pytest.raises(ValueError):
        inventory_after(1, [("transfer", 1)])


def test_negative_qty_and_initial_raise():
    with pytest.raises(ValueError):
        inventory_after(1, [("sell", -1)])
    with pytest.raises(ValueError):
        inventory_after(-1, [])
