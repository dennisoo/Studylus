def vertical_peak_counts(grid):
    if not grid:
        return []
    rows = grid.split('/')
    padded = [''] + rows + ['']
    return [sum((j >= len(up) or value > up[j]) and
                (j >= len(down) or value > down[j])
                for j, value in enumerate(mid))
            for up, mid, down in zip(padded, padded[1:], padded[2:])]
