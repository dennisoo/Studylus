def ration(items, target):
    positive = set()
    negative = set()
    for i, value in enumerate(items):
        if value == 0:
            positive.clear()
            negative.clear()
            continue
        if value > 0:
            positive.add(value)
        else:
            negative.add(value)
        if len(positive) - 2 * len(negative) == target:
            return i
    return -1
