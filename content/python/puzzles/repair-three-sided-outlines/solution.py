def slant_frame_count(grid):
    if not grid:
        return 0
    board = grid.split('/')
    height, width = len(board), len(board[0])
    count = 0
    for y, row in enumerate(board):
        for x in range(width):
            for span in range(2, width - x + 1):
                if '.' in row[x:x + span]:
                    break
                for depth in range(2, min(height - y, width - x - span + 1)):
                    if any(
                        board[y + i][x + i] != 'x'
                        or board[y + i][x + i + span - 1] != 'x'
                        for i in range(1, depth)
                    ):
                        break
                    count += '.' not in board[y + depth][x + depth:x + depth + span]
    return count
