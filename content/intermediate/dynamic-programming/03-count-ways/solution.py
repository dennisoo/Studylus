def count_ways(n):
    ways = [0] * (n + 1)
    ways[0] = 1
    for step in range(1, n + 1):
        for jump in (1, 2, 3):
            if jump <= step:
                ways[step] += ways[step - jump]
    return ways[n]
