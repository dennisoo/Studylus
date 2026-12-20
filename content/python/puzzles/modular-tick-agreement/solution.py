def sync(left, right):
    i = j = 0
    a = b = 0
    while i < len(left) and j < len(right):
        width, length = left[i], right[j]
        end_a, end_b = a + width, b + length
        low, high = max(a, b, 1), min(end_a, end_b)
        if width == length:
            if a == b and low < high:
                return low
        else:
            tick, remainder = divmod(a * length - b * width, length - width)
            if remainder == 0 and low <= tick < high:
                return tick
        if end_a <= end_b:
            i += 1
            a = end_a
        if end_b <= end_a:
            j += 1
            b = end_b
    return -1
