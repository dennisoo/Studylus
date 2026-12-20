rows = 3
columns = 4
table = [[1] * columns for _ in range(rows)]

for row in range(1, rows):
    for column in range(1, columns):
        above = table[row - 1][column]
        left = table[row][column - 1]
        table[row][column] = above + left

print(table[-1][-1])
