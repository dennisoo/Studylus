def eyes(board):
    rows = board.split('/') if board else []
    height = len(rows)
    width = len(rows[0]) if rows else 0

    def first(r, c, dr, dc):
        r += dr
        c += dc
        while 0 <= r < height and 0 <= c < width:
            if rows[r][c] != '.':
                return rows[r][c]
            r += dr
            c += dc
        return ''

    count = 0
    for r, row in enumerate(rows):
        for c, mark in enumerate(row):
            if mark == '.':
                a, b, d, e = (first(r, c, dr, dc) for dr, dc in
                              [(-1, -1), (1, 1), (-1, 1), (1, -1)])
                count += bool(a and d and a == b and d == e and a != d)
    return count
