def ends(scores):
    low = 0
    high = len(scores) - 1
    total = 0
    weight = 1
    while low <= high:
        if weight % 2:
            total += weight * scores[low]
            low += 1
        else:
            total += weight * scores[high]
            high -= 1
        weight += 1
    return total
