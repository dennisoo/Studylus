def sign_light_rows(grid):
    rows = grid.split('/') if grid else []
    result = []
    for i, row in enumerate(rows):
        for j, value in enumerate(row):
            if value not in '.#':
                end = i
                while end + 1 < len(rows) and rows[end + 1][j] == '.':
                    end += 1
                result.append(end)
    return result
