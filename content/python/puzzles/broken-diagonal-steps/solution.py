def count_broken_diagonals(grid):
    if not grid:
        return 0
    rows = grid.split('/')
    height, width = len(rows), len(rows[0])
    count = 0
    for direction, side in ((1, 0), (-1, width - 1)):
        starts = [(0, c) for c in range(width)] + [(r, side) for r in range(1, height)]
        for r, c in starts:
            line = []
            while r < height and 0 <= c < width:
                line.append(rows[r][c])
                r, c = r + 1, c + direction
            if len(line) >= 3:
                wrong = [i for i, value in enumerate(line) if value != 'abc'[i % 3]]
                count += len(wrong) == 1 and 0 < wrong[0] < len(line) - 1
    return count
