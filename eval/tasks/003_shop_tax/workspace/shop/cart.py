"""Checkout."""
from shop.pricing import TAX_RATE, discounted, subtotal


def checkout_total(items, discount_percent=0):
    """Discounted subtotal plus tax, rounded to 2 places."""
    before_tax = subtotal(items)
    discounted_amount = discounted(before_tax, discount_percent)
    with_tax = before_tax * (1 + TAX_RATE)
    return round(with_tax + discounted_amount * TAX_RATE, 2)
