import math


def length(v):
    return round(math.sqrt(sum(x * x for x in v)), 2)
