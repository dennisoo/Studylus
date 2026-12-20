def escorted_letter_pairs(grid):
    rows = grid.split('/')
    result = 0
    for upper, lower in zip(rows, rows[1:]):
        previous = {}
        for j, value in enumerate(upper):
            if value != '.':
                if value in previous and value in lower[previous[value] + 1:j]:
                    result += 1
                previous[value] = j
    return result
