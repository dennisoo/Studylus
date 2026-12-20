def first_low_chart_index(values):
    for i, value in enumerate(values):
        neighbors = values[max(0, i - 2):i + 3]
        above = sum(neighbor > value for neighbor in neighbors)
        if len(neighbors) >= 3 and 2 * above > len(neighbors):
            return i
    return -1
