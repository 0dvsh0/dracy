def median_value(values):
    if not values:
        raise ValueError("empty")
    return float(values[len(values) // 2])
