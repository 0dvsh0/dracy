"""Pricing helpers: subtotal, discount, tax."""

TAX_RATE = 0.20


def subtotal(items):
    """Sum (unit_price, quantity) items before discount and tax."""
    return sum(unit_price * quantity for unit_price, quantity in items)


def discounted(amount, discount_percent=0):
    """Amount after discount_percent% off."""
    return amount * (discount_percent / 100)
