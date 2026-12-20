def count_drained_wet_cells(grid):
    rows = grid.split('/') if grid else []
    drained = {j for row in rows for j, value in enumerate(row) if value == 'X'}
    count = 0
    for row in rows:
        padded = '.' + row + '.'
        for j, value in enumerate(row):
            if value == 'W' and j in drained and 'D' in (padded[j], padded[j + 2]):
                count += 1
    return count
