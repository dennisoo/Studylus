import math


def euclidean(p, q):
    if len(p) != len(q):
        raise ValueError("different number of coordinates")
    return sum(math.sqrt((a - b) ** 2) for a, b in zip(p, q))
