def land(rows):
    from collections import Counter

    arrivals = Counter()
    for r, (upper, lower) in enumerate(zip(rows, rows[1:])):
        for c, mark in enumerate(upper):
            options = sorted((lower[x], x) for x in (c - 1, c + 1)
                             if 0 <= x < len(lower) and lower[x] > mark)
            if options and (len(options) == 1 or options[0][0] != options[1][0]):
                arrivals[r, options[0][1]] += 1
    return sum(count == 2 for count in arrivals.values())
