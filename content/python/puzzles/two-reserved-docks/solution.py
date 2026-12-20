def earliest_berth_pair(row, first_len, second_len):
    exits = [i for i, berth in enumerate(row) if berth == 'e']
    if len(exits) < 2:
        return []

    def spots(size):
        for start in range(len(row) - size + 1):
            end = start + size - 1
            if row[start:end + 1] == '.' * size:
                gate = min(exits, key=lambda x: (min(abs(x - start), abs(x - end)), x))
                yield start, end, gate

    right = list(spots(second_len))
    for start, end, gate in spots(first_len):
        for left, last, other in right:
            if other != gate and (end < left or last < start):
                return [start, left]
    return []
