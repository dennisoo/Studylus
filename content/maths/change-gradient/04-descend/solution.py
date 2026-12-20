def descend(slope, start, rate, steps):
    w = start
    visited = [w]
    for _ in range(steps):
        w = w - rate * slope(w)
        visited.append(w)
    return [round(v, 3) for v in visited]
