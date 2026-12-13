"""Per-tier discount amounts."""


def bronze_discount(subtotal):
    rate = 0.10
    return round(subtotal * rate, 2)


def silver_discount(subtotal):
    rate = 0.10
    return round(subtotal * rate, 2)


def gold_discount(subtotal):
    rate = 0.10
    return round(subtotal * rate, 2)


def platinum_discount(subtotal):
    rate = 0.10
    return round(subtotal * rate, 2)
