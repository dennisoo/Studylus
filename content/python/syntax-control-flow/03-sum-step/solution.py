def sum_step(start, stop, step):
    total = 0
    for value in range(start, stop + 1, step):
        total += value
    return total
