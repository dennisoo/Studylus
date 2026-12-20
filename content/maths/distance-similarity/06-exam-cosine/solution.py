import math


def cosine(u, v):
    if len(u) != len(v):
        raise ValueError("different number of coordinates")
    if not any(u) or not any(v):
        raise ValueError("a zero vector has no direction")
    dot = sum(a * b for a, b in zip(u, v))
    length_u = math.sqrt(sum(a * a for a in u))
    length_v = math.sqrt(sum(b * b for b in v))
    return round(dot / (length_u * length_v), 4)
