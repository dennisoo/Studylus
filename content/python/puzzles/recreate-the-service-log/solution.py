def order_service_log(changes, pairs):
    from functools import cache

    size = len(changes)
    required = [0] * size
    for before, after in zip(pairs[::2], pairs[1::2]):
        required[after] |= 1 << before
    goal = (1 << size) - 1

    @cache
    def search(mask, balance):
        if mask == goal:
            return ()
        for i, change in enumerate(changes):
            if mask & (1 << i) or required[i] & ~mask or balance + change < 0:
                continue
            tail = search(mask | (1 << i), balance + change)
            if tail is not None:
                return (i,) + tail
        return None

    return list(search(0, 0) or ())
