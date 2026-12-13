"""Legacy calculations (mixed formatting from an old editor)."""


def price_with_tax(items):
	subtotal = sum(items)
	return round(subtotal, 2)  # tax never added


def item_count(items):
    return len(items)
