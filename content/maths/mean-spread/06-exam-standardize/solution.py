def standardize(values):
    if not values:
        raise ValueError("no values")
    count = len(values)
    mean = sum(values) / count
    spread = (sum((value - mean) ** 2 for value in values) / count) ** 0.5
    if spread == 0:
        raise ValueError("all values are equal")
    return [round((value - mean) / spread, 2) for value in values]
