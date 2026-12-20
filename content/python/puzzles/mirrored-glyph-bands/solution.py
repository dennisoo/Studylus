def band(board):
    rows = board.split('/') if board else []
    swap = str.maketrans('ab', 'ba')
    last = {}
    first = best = 0
    for r, raw in enumerate(rows):
        row = raw if r % 2 == 0 else raw[::-1].translate(swap)
        for c, mark in enumerate(row):
            if mark != '?':
                other = 'b' if mark == 'a' else 'a'
                first = max(first, last.get((c, other), -1) + 1)
                last[c, mark] = r
        best = max(best, r - first + 1)
    return best
