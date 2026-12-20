def truce(first, other):
    places = {name: j for j, name in enumerate(other)}
    before = len(other)
    best = None
    for i, name in enumerate(first):
        j = places[name]
        if i and 0 < j < before:
            rank = (abs(i - j), i, name)
            if best is None or rank < best:
                best = rank
        before = min(before, j)
    return '' if best is None else best[2]
