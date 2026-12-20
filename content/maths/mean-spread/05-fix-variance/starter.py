def variance(values):
    if not values:
        raise ValueError("no values")
    mean = sum(values) / len(values)
    squares = [(value - mean) ** 2 for value in values]
    return sum(squares) / (len(values) - 1)
