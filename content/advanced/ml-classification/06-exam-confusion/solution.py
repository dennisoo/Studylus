def confusion(actual, predicted, positive):
    counts = {"tp": 0, "fp": 0, "fn": 0, "tn": 0}
    for a, p in zip(actual, predicted):
        if p == positive:
            counts["tp" if a == positive else "fp"] += 1
        else:
            counts["fn" if a == positive else "tn"] += 1
    return counts
