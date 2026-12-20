def bounds_span(numbers):
    if not numbers:
        return (0, 0, 0)
    low = min(numbers)
    high = max(numbers)
    return (low, high, high - low)
