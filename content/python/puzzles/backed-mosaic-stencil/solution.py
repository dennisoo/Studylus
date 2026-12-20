def first_coverable_tile(grid):
    if not grid:
        return -1
    rows = grid.split('/')
    height, width = len(rows), len(rows[0])
    count = height * width
    digits = [int(value) for row in rows for value in row]

    def border(i):
        r, c = divmod(i, width)
        return r in (0, height - 1) or c in (0, width - 1)

    def fit(i, j):
        first, second = digits[i], digits[j]
        return (abs(first - second) <= 1
                or (border(i) and border(j) and first + second == 9))

    bad = [0] * count
    total = 0
    for i in range(count):
        r, c = divmod(i, width)
        for neighbor, present in ((i + 1, c + 1 < width), (i + width, r + 1 < height)):
            if present and not fit(i, neighbor):
                total += 1
                bad[i] += 1
                bad[neighbor] += 1
    for i in range(count):
        r, c = divmod(i, width)
        if (bad[i] == total
                and (not 0 < c < width - 1 or fit(i - 1, i + 1))
                and (not 0 < r < height - 1 or fit(i - width, i + width))):
            return i
    return -1
