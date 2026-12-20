def shift(stencil):
    for gap in range(1, len(stencil)):
        pairs = [(a, b) for a, b in zip(stencil, stencil[gap:]) if '.' not in (a, b)]
        if len(pairs) > 1 and sum(a != b for a, b in pairs) == 1:
            return gap
    return -1
