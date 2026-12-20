def bins(values, low, high):
    result = []
    first, second, third = [], [], []
    for value in values:
        if value < 0:
            result.extend(first + second + third + [value])
            first, second, third = [], [], []
        elif value <= low:
            first.append(value)
        elif value <= high:
            second.append(value)
        else:
            third.append(value)
    return result + first + second + third
