def glow(rows):
    total = 0
    for column in zip(*rows):
        if '#' not in column:
            continue
        total += column.index('#') + column[::-1].index('#')
    return total
