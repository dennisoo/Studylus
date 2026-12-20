def times_vector(m, v):
    return [sum(a * b for a, b in zip(row, v)) for row in m]


identity = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
swap = [[0, 1], [1, 0]]
print(times_vector(identity, [4, -2, 7]))
print(times_vector(swap, [10, 20]))
print(times_vector([[1, 1]], [3, 4]))
