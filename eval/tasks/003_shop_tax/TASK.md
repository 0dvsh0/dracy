# Task 003 — shop_tax (multi-file)

The `shop` package is split across two files:

- `shop/pricing.py` — `subtotal(items)`, `discounted(subtotal, discount_percent)`, `TAX_RATE`
- `shop/cart.py` — `checkout_total(items, discount_percent=0)`

Required behaviour:

1. `subtotal` sums `(unit_price, quantity)` items.
2. `discounted` applies `discount_percent` as a **percentage off** the subtotal.
3. Tax is **10%** (`TAX_RATE = 0.10`), charged **once**, on the **discounted** subtotal.
4. `checkout_total` = discounted subtotal + tax on that discounted subtotal,
   rounded to 2 decimal places. Empty cart is `0.0`.

Both files contain bugs and both must change for checkout to be correct:
`pricing.py` has the wrong tax rate and a wrong discount formula, and
`cart.py` applies tax twice / on the wrong amount. Keep all public names.
