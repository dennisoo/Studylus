def fill(values):
    known = [i for i, value in enumerate(values) if value is not None]
    if not known:
        return list(values)
    result = []
    for i in range(len(values)):
        nearest = min(known, key=lambda j: (abs(i - j), j))
        result.append(values[nearest])
    return result
