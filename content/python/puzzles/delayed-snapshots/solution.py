def snap(values, mark):
    result = []
    for i, current in enumerate(values):
        result.append(current)
        if i and current == mark:
            result.append(values[0])
    return result
