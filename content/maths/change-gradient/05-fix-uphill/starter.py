def find_low(f, start, rate, steps):
    w = start
    for _ in range(steps):
        slope = (f(w + 0.001) - f(w - 0.001)) / 0.002
        w = w + rate * slope
    return round(w, 2)
