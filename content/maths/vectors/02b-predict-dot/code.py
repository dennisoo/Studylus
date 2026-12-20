import math

u = [2, 1]
v = [-1, 2]
w = [-2, -1]
print(sum(a * b for a, b in zip(u, v)))
print(sum(a * b for a, b in zip(u, w)))
print(math.hypot(6, 8))
