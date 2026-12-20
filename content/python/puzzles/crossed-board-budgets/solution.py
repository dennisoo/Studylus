def cuts(board):
    from collections import Counter

    rows = board.split('/') if board else []
    if not rows:
        return 0
    width = len(rows[0])
    top = [0] * width
    bottom = [sum(map(int, col)) for col in zip(*rows)]
    count = 0
    for row in rows[:-1]:
        for c, digit in enumerate(row):
            top[c] += int(digit)
            bottom[c] -= int(digit)
        targets = Counter()
        total = 0
        for value in top[:-1]:
            total += value
            targets[total] += 1
        total = 0
        for value in bottom[:0:-1]:
            total += value
            count += targets[total]
    return count
