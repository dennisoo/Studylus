def mean_error(actual, predicted):
    distances = [abs(a - p) for a, p in zip(actual, predicted)]
    return sum(distances) / len(distances)
