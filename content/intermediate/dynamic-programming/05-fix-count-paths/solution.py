def count_paths(grid):
    rows = len(grid)
    columns = len(grid[0])
    table = [[0] * columns for _ in range(rows)]
    table[0][0] = 1
    for row in range(rows):
        for column in range(columns):
            if grid[row][column] == 1:
                continue
            if row > 0:
                table[row][column] += table[row - 1][column]
            if column > 0:
                table[row][column] += table[row][column - 1]
    return table[-1][-1]
