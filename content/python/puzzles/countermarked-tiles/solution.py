def max_plus_score(grid):
    from itertools import product

    if not grid:
        return -1
    board = [[int(cell) for cell in row] for row in grid.split('/')]
    best = -1
    for i, row in enumerate(board):
        for j, center in enumerate(row):
            arms = []
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                r, c = i + dr, j + dc
                values = {}
                score = 0
                while 0 <= r < len(board) and 0 <= c < len(row):
                    value = board[r][c]
                    score += value
                    values[value] = score
                    r, c = r + dr, c + dc
                arms.append(values.items())
            for choices in product(*arms):
                if len({tip for tip, _ in choices}) == 4:
                    best = max(best, center + sum(score for _, score in choices))
    return best
