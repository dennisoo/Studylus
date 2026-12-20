def rotate_right(items, k):
    if not items:
        return []
    shift = k % len(items)
    if shift == 0:
        return items.copy()
    return items[-shift:] + items[:-shift]
