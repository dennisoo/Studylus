def cuts(strip):
    n = len(strip)
    if not n:
        return 0
    spans = {}
    best = {}
    for end in range(1, n + 1):
        low = high = strip[end - 1]
        for start in range(end - 1, -1, -1):
            low = min(low, strip[start])
            high = max(high, strip[start])
            spread = high - low
            spans[start, end] = spread
            if start == 0:
                best[start, end] = 1
                continue
            best[start, end] = 0
            for prev in range(start):
                count = best[prev, start]
                size_ok = start - prev == end - start
                span_ok = spans[prev, start] == spread
                if count and size_ok != span_ok:
                    best[start, end] = max(best[start, end], count + 1)
    return max(best[i, n] for i in range(n))
