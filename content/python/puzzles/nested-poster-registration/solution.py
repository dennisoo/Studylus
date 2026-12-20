def poster_placements(board, poster):
    if not board.partition('/')[0] or not poster.partition('/')[0]:
        return []
    board_rows, poster_rows = board.split('/'), poster.split('/')
    result = []
    for i in range(len(board_rows) - len(poster_rows) + 1):
        for j in range(len(board_rows[0]) - len(poster_rows[0]) + 1):
            pairs = [(value, board_rows[i + r][j + c])
                     for r, row in enumerate(poster_rows)
                     for c, value in enumerate(row)]
            colors = {land for ink, land in pairs if ink == '?'}
            if len(colors) <= 1 and all(ink == '?' or ink == land
                                        for ink, land in pairs):
                result.append(i * len(board_rows[0]) + j)
    return result
