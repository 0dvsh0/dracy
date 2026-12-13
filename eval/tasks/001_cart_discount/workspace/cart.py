"""Shopping-cart totals."""


def cart_total(items, discount_percent=0):
    """Total for (unit_price, quantity) items after a percentage discount."""
    subtotal = sum(unit_price * quantity for unit_price, quantity in items)
    total = subtotal - discount_percent
    return round(total, 2)
