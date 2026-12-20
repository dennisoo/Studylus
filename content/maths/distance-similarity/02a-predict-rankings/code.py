import math

query = [1, 1]
a = [4, 4]
b = [6, 1]


def blocks(p, q):
    return sum(abs(x - y) for x, y in zip(p, q))


print(round(math.dist(query, a), 2), math.dist(query, b))
print(blocks(query, a), blocks(query, b))
if math.dist(query, a) < math.dist(query, b):
    print("straight line: a")
else:
    print("straight line: b")
if blocks(query, a) < blocks(query, b):
    print("city blocks: a")
else:
    print("city blocks: b")
