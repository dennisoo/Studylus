def fill(values):
    result = list(values)
    following = None
    right = [None] * len(values)
    for i in range(len(values) - 1, -1, -1):
        if values[i] is not None:
            following = i
        right[i] = following
    previous = None
    for i, reading in enumerate(values):
        if reading is None:
            after = right[i]
            if previous is not None and (after is None or i - previous <= after - i):
                result[i] = result[previous]
            elif after is not None:
                result[i] = values[after]
        if result[i] is not None:
            previous = i
    return result
