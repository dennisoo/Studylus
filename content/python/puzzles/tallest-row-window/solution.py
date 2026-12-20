def shelf(rows):
    best = 0
    for upper, lower in zip(rows, rows[1:]):
        steps = [int(b) - int(a) for a, b in zip(upper, lower)]
        for start in range(len(steps)):
            level = 0
            for stop in range(start, len(steps)):
                level += steps[stop]
                if level == 0:
                    best = max(best, stop - start + 1)
                if level <= 0:
                    break
    return best
