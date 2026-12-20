def duet(n, meters):
    from math import lcm

    count = 1 << len(meters)
    exact = [0] * count
    for mask in range(1, count):
        periods = [p for i, p in enumerate(meters) if mask & (1 << i)]
        exact[mask] = n // lcm(*periods)
    for i in range(len(meters)):
        bit = 1 << i
        for mask in range(1, count):
            if not mask & bit:
                exact[mask] -= exact[mask | bit]
    return sum((j - i) * exact[(1 << i) | (1 << j)]
               for j in range(len(meters)) for i in range(j))
