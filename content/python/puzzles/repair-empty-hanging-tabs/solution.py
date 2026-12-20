def count_hanging_tabs(grid):
    rows = grid.split('/')
    return sum(top == 'T' and bottom == '.'
               for upper, lower in zip(rows, rows[1:])
               for top, bottom in zip(upper, lower))
