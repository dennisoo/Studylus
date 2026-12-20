def multiply(a, b):
    if len(a[0]) != len(b):
        raise ValueError("shapes do not fit")
    columns = list(zip(*b))
    return [[sum(x * y for x, y in zip(row, col)) for col in columns] for row in a]
