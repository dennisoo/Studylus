def duos(rows):
    from collections import Counter

    sides = Counter()
    specific = Counter()
    total = 0
    for n, d in rows:
        center = (2 * n + d) // (2 * d)
        error = n - center * d
        if not error:
            continue
        side = 1 if error > 0 else -1
        total += sides[center, -side] - specific[center, -side, d]
        sides[center, side] += 1
        specific[center, side, d] += 1
    return total
