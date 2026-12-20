def beats(left, right):
    def signatures(trace, size):
        patterns = set()
        for start in range(len(trace) - 2 * size + 1):
            beat = trace[start:start + size]
            if beat == trace[start + size:start + 2 * size]:
                cycle = tuple(beat)
                patterns.add(min(cycle[i:] + cycle[:i] for i in range(size)))
        return patterns

    for size in range(min(len(left), len(right)) // 2, 0, -1):
        if signatures(left, size) & signatures(right, size):
            return size
    return 0
