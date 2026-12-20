def first_corner_turn(grid, codes):
    if not grid:
        return -1
    rows = grid.split('/')
    height, width = len(rows), len(rows[0])
    for r, dr in ((0, 1), (height - 1, -1)):
        for c, dc in ((0, 1), (width - 1, -1)):
            if width < 2 or height < 2:
                return -1
            first, final = rows[r][c], rows[r + dr][c + dc]
            options = (rows[r + dr][c], rows[r][c + dc])
            if first == codes[0] and final == codes[2] and codes[1] in options:
                return r * width + c
    return -1
