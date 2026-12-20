def rim(board):
    from itertools import combinations

    rows = board.split('/') if board else []
    history = {}
    best = 0
    for r, row in enumerate(rows):
        for ink, other in [('a', 'b'), ('b', 'a')]:
            cols = [c for c, mark in enumerate(row) if mark == ink]
            for x, y in combinations(cols, 2):
                span = y - x
                if r - span in history.get((x, y, other), ()):
                    best = max(best, span)
                history.setdefault((x, y, ink), set()).add(r)
    return best
