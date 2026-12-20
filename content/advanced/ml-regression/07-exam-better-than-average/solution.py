def score(actual, predicted):
    average = sum(actual) / len(actual)
    model_error = sum((a - p) ** 2 for a, p in zip(actual, predicted))
    average_error = sum((a - average) ** 2 for a in actual)
    return round(1 - model_error / average_error, 2)
