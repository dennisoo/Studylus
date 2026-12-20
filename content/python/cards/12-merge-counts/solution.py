def merge_counts(left, right):
    merged = left.copy()
    for key, value in right.items():
        merged[key] = merged.get(key, 0) + value
    return merged
