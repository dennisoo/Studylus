def count_hanging_tabs(grid):
    from itertools import zip_longest

    rows = grid.split('/')
    return sum(top == 'T' and bottom == '.'
               for upper, lower in zip(rows, rows[1:])
               for top, bottom in zip_longest(upper, lower, fillvalue='.'))
