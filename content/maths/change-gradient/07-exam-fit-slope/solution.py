def fit_slope(xs, ys, rate, steps):
    w = 0.0
    for _ in range(steps):
        slope = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)
        w -= rate * slope
    return round(w, 3)
