def first_matching_cut(values, target):
    if len(values) < 2:
        return -1
    peaks = values.copy()
    for i in range(len(values) - 2, -1, -1):
        peaks[i] = max(peaks[i], peaks[i + 1])
    total = 0
    for i in range(1, len(values)):
        total += values[i - 1]
        if total - peaks[i] == target:
            return i
    return -1
