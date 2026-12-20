def smallest_triangle_leg(grid):
    if not grid:
        return -1
    board = grid.split('/')
    height, width = len(board), len(board[0])

    def cell(r, c):
        return board[r][c] if 0 <= r < height and 0 <= c < width else '.'

    for length in range(2, min(height, width), 2):
        half = length // 2
        for r, row in enumerate(board):
            for c, value in enumerate(row):
                if value != 'a':
                    continue
                for dr, dc in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                    other_dr, other_dc = dc, -dr
                    mid_r = r + (dr + other_dr) * half
                    mid_c = c + (dc + other_dc) * half
                    if (cell(r + dr * length, c + dc * length) == 'b'
                            and cell(r + other_dr * length,
                                     c + other_dc * length) == 'c'
                            and cell(mid_r, mid_c) == 'm'):
                        return length
    return -1
