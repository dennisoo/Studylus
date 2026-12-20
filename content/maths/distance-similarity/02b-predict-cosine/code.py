import math


def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    length_a = math.sqrt(sum(x * x for x in a))
    length_b = math.sqrt(sum(x * x for x in b))
    return dot / (length_a * length_b)


base = [1, 2]
others = [[3, 6], [-2, 1], [-1, -2], [2, 1]]
for other in others:
    print(other, round(cosine(base, other), 4))
