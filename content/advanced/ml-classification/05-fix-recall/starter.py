def recall(actual, predicted):
    hits = sum(1 for a, p in zip(actual, predicted) if a == 1 and p == 1)
    divisor = sum(predicted)
    return round(hits / divisor, 2)
