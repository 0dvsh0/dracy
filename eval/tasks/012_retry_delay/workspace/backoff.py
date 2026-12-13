def retry_delay(attempt, base=1.0, cap=30.0):
    return min(cap, base * (attempt + 1))
