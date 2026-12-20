from itertools import accumulate


def seam(a, b, keep):
    left = list(accumulate(a, initial=0))
    right = list(accumulate(b, initial=0))
    total = left[-1] + right[-1]
    j = len(b)
    best = None
    for i in range(keep, len(left)):
        while j > keep and 2 * (left[i] + right[j]) > total:
            j -= 1
        for k in {j, min(j + 1, len(b))}:
            score = (abs(2 * (left[i] + right[k]) - total), i + k, i)
            if best is None or score < best[0]:
                best = (score, (i, k))
    return best[1]
