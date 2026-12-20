def dock(heights):
    if not heights:
        return 0
    records = [(0, 0)] * len(heights)
    records[0] = (1, 0)
    for i, (length, last) in enumerate(records):
        if not length:
            continue
        for step in sorted({1, heights[i]}):
            j = i + step
            if j >= len(heights) or heights[j] == heights[i]:
                continue
            sign = 1 if heights[j] > heights[i] else -1
            if sign != last and length + 1 > records[j][0]:
                records[j] = (length + 1, sign)
    return max(length for length, _ in records)
