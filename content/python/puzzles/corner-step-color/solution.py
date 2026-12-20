def edges(height, width, row, col):
    gaps = [row, height - 1 - row, col, width - 1 - col]
    cut = sorted(gaps)[1]
    closer = sum(gap < cut for gap in gaps)
    tied = gaps.count(cut)
    return tied if closer else tied * (tied - 1) // 2
