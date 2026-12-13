# Task 001 — cart_discount

`cart.py` exposes one function:

```python
cart_total(items, discount_percent=0)
```

- `items` is a list of `(unit_price, quantity)` tuples.
- `discount_percent` is a percentage: `10` means 10% off the subtotal.
- Return the total after discount, rounded to 2 decimal places.
- An empty cart costs `0.0`. A 100% discount costs `0.0`.

Fix `cart.py` so it behaves as above, keeping the same function signature.
Use the tools to look at the code, edit it, and run `run_pytest` if a test
suite is present in the workspace.
