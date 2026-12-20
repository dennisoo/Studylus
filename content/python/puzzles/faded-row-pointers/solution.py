def rightmost_unshadowed_marks(grid):
    if not grid:
        return []
    shadow = set()
    result = []
    for row in grid.split('/'):
        marks = {j for j, cell in enumerate(row) if cell == 'x'}
        result.append(max(marks - shadow, default=-1))
        shadow = marks | {j + 1 for j in marks}
    return result
