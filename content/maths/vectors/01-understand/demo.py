import math

u = [2, 1]
v = [1, 3]
added = [a + b for a, b in zip(u, v)]
doubled = [2 * a for a in u]
size = math.hypot(*u)
dot = sum(a * b for a, b in zip(u, v))
print(added, doubled, round(size, 2), dot)
