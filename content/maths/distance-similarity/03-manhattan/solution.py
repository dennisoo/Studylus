def manhattan(p, q):
    if len(p) != len(q):
        raise ValueError("different number of coordinates")
    return sum(abs(a - b) for a, b in zip(p, q))
