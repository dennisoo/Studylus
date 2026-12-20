def duet(n, meters):
    from itertools import combinations
    from math import lcm

    total = 0
    for i, j in combinations(range(len(meters)), 2):
        base = lcm(meters[i], meters[j])
        count = n // base
        for k, period in enumerate(meters):
            if k not in (i, j):
                count -= n // lcm(base, period)
        total += (j - i) * count
    return total
