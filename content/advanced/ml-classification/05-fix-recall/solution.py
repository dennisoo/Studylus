def recall(actual, predicted):
    hits = sum(1 for a, p in zip(actual, predicted) if a == 1 and p == 1)
    divisor = sum(actual)
    return round(hits / divisor, 2)
