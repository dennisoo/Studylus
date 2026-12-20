def min_left_removals(items):
    cut = 0
    for i, item in enumerate(items):
        if item >= 0:
            continue
        if (
            i == 0 or i + 1 == len(items)
            or min(items[i - 1], items[i + 1]) < 0
            or items[i - 1] + items[i + 1] < -item
        ):
            cut = i + 1
    while cut < len(items) and items[cut] < 0:
        cut += 1
    return cut
