import math


def euclidean(p, q):
    if len(p) != len(q):
        raise ValueError("different number of coordinates")
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(p, q)))
