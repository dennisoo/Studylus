u = [3, 1]
v = [-1, 2]
added = [a + b for a, b in zip(u, v)]
scaled = [2 * a for a in added]
print(added)
print(scaled)
print(u + v)
