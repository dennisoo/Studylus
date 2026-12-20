def count_paths(grid):
    rows = len(grid)
    columns = len(grid[0])
    table = [[1] * columns for _ in range(rows)]
    for row in range(1, rows):
        for column in range(1, columns):
            if grid[row][column] == 1:
                table[row][column] = 0
            else:
                table[row][column] = table[row - 1][column] + table[row][column - 1]
    return table[-1][-1]
