def times_vector(m, v):
    return [sum(a * b for a, b in zip(row, v)) for row in m]
