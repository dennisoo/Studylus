import math


def unit(v):
    size = math.sqrt(sum(x * x for x in v))
    if size == 0:
        raise ValueError("the zero vector has no direction")
    return [round(x / size, 3) for x in v]
