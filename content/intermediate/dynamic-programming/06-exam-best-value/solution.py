def best_value(items, capacity):
    best = [[0] * (capacity + 1)]
    for weight, value in items:
        before = best[-1]
        row = []
        for room in range(capacity + 1):
            if weight <= room:
                row.append(max(before[room], before[room - weight] + value))
            else:
                row.append(before[room])
        best.append(row)
    return best[-1][capacity]
