def pair_sums(left, right):
    result = []
    for a, b in zip(left, right):
        result.append(a + b)
    return result
