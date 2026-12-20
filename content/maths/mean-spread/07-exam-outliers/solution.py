def outliers(values, limit):
    if not values:
        raise ValueError("no values")
    count = len(values)
    mean = sum(values) / count
    spread = (sum((value - mean) ** 2 for value in values) / count) ** 0.5
    if spread == 0:
        return []
    return [value for value in values if abs(value - mean) / spread > limit]
