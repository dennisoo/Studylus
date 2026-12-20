def pin(base, edits):
    slots = [[] for _ in range(len(base) + 1)]
    for index, value in edits:
        slots[index].append(value)
    result = []
    for index, value in enumerate(base):
        result.extend(slots[index])
        result.append(value)
    return result + slots[-1]
