def join(a, b, mark):
    left = a[:a.index(mark) + 1] if mark in a else a
    last = max((i for i, x in enumerate(b) if x == mark), default=-1)
    return left + b[last + 1:]
