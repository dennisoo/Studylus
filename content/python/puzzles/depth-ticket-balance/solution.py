def direct_child_counts(depths):
    parents = []
    counts = [0] * len(depths)
    for i, depth in enumerate(depths):
        if depth > len(parents):
            return [-1]
        del parents[depth:]
        if depth:
            counts[parents[-1]] += 1
        parents.append(i)
    return counts
