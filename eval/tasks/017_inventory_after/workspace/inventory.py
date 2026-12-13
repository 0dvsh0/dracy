def inventory_after(initial, events):
    if initial < 0:
        raise ValueError("negative initial")
    stock = initial
    for kind, qty in events:
        if qty < 0:
            raise ValueError("negative qty")
        if kind == "restock":
            stock += qty
        elif kind == "sell":
            stock -= qty
        else:
            raise ValueError(f"unknown event: {kind}")
    return stock
