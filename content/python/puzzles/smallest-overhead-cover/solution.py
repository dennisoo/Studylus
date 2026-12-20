def smallest_clear_cover(grid, required):
    from collections import Counter

    if not grid or not required:
        return []
    rows = grid.split('/')
    height, width = len(rows), len(rows[0])
    required = Counter(required)
    required['#'] = 0
    sums = {}
    for symbol in required:
        table = [[0] * (width + 1) for _ in range(height + 1)]
        for y, row in enumerate(rows):
            seen = 0
            for x, value in enumerate(row):
                seen += value == symbol
                table[y + 1][x + 1] = table[y][x + 1] + seen
        sums[symbol] = table

    def covers(y, x, end_y, end_x):
        for symbol, amount in required.items():
            table = sums[symbol]
            whole = table[end_y][end_x] - table[y][end_x]
            excluded = table[end_y][x] - table[y][x]
            found = whole - excluded
            if (symbol == '#' and found) or found < amount:
                return False
        return True

    best = None
    for y in range(height):
        for x in range(width):
            for end_y in range(y + 1, height + 1):
                for end_x in range(x + 1, width + 1):
                    score = ((end_y - y) * (end_x - x), y * width + x)
                    if (best is None or score < best) and covers(y, x, end_y, end_x):
                        best = score
    return list(best) if best is not None else []
