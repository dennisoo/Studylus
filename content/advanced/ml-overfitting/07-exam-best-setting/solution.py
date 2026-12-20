def best_setting(scores):
    best = None
    best_mean = None
    for setting in sorted(scores):
        mean = sum(scores[setting]) / len(scores[setting])
        if best is None or mean > best_mean:
            best = setting
            best_mean = mean
    return best
