def align(left, right):
    from itertools import zip_longest

    scanned = ((i, value) for i, value in enumerate(left) if value != 0)
    for a, b in zip_longest(scanned, enumerate(right)):
        if a is None:
            return [len(left), b[0]]
        if b is None:
            return [a[0], len(right)]
        if a[1] != b[1]:
            return [a[0], b[0]]
    return []
