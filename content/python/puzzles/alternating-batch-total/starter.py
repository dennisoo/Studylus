def row_sum(n):
    from math import isqrt

    rows = (isqrt(8 * n + 1) - 1) // 2
    remaining = n - rows * (rows + 1) // 2
    full = rows * (rows + 1) * (rows + 2) // 6
    if remaining % 2 == 0:
        return full + remaining * (2 * rows + 3 - remaining) // 2
    return full + remaining * (remaining + 1) // 2
