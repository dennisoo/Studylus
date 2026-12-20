def half_covered_positions(grid):
    rows = grid.split('/') if grid else []
    width = len(rows[0]) if rows else 0
    marks = {(i, j) for i, row in enumerate(rows)
             for j, value in enumerate(row) if value == '#'}
    result = []
    for i, row in enumerate(rows):
        for j, value in enumerate(row):
            horizontal = ((i, j - 1) in marks) + ((i, j + 1) in marks)
            vertical = ((i - 1, j) in marks) + ((i + 1, j) in marks)
            if value == '.' and horizontal >= 1 and vertical >= 1:
                result.append(i * width + j)
    return result
