def correct_scores(values):
    out = values.copy()
    for i in range(1, len(values) - 1):
        if out[i] < min(out[i - 1], out[i + 1]):
            out[i] = max(values[i - 1], values[i + 1])
    return out
