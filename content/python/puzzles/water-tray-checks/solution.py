def largest_wet_tray_area(grid):
    if not grid:
        return 0
    rows = grid.split('/')
    height, width = len(rows), len(rows[0])

    def prefix(symbol):
        table = [[0] * (width + 1) for _ in range(height + 1)]
        for y, row in enumerate(rows):
            seen = 0
            for x, value in enumerate(row):
                seen += value == symbol
                table[y + 1][x + 1] = table[y][x + 1] + seen
        return table

    def area(table, y, x, end_y, end_x):
        return table[end_y][end_x] - table[y][end_x] - table[end_y][x] + table[y][x]

    walls, wet, outlets = (prefix(value) for value in '#.e')
    best = 0
    for y in range(height - 2):
        for end_y in range(y + 2, height):
            for x in range(width - 2):
                if rows[y][x] != '#' or rows[end_y][x] != '#':
                    continue
                for end_x in range(x + 2, width):
                    size = (end_y - y - 1) * (end_x - x - 1)
                    right_corners = rows[y][end_x] + rows[end_y][end_x]
                    if size <= best or right_corners != '##':
                        continue
                    if area(wet, y + 1, x + 1, end_y, end_x) != size:
                        continue
                    border = 2 * (end_y - y + end_x - x)
                    if (area(walls, y, x, end_y + 1, end_x + 1) == border - 1
                            and area(outlets, y, x, end_y + 1, end_x + 1) == 1):
                        best = size
    return best
