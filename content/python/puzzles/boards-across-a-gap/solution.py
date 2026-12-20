def board_color_differences(first_board, second_board, row_offset, col_offset):
    def colors(board, row_shift, col_shift):
        return {(r + row_shift, c + col_shift): value
                for r, row in enumerate(board.split('/'))
                for c, value in enumerate(row) if value != '.'}

    first = colors(first_board, 0, 0)
    second = colors(second_board, row_offset, col_offset)
    return [len(first.keys() - second.keys()), len(second.keys() - first.keys()),
            sum(first[key] != second[key] for key in first.keys() & second.keys())]
