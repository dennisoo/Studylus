def min_fold_cost(strip, target):
    length = len(strip)
    target_len = len(target)
    if target_len > length:
        return -1
    mismatch = [[0] for _ in range(length)]
    for seam in range(1, length):
        for size in range(1, min(seam, length - seam) + 1):
            wrong = mismatch[seam][-1] + (strip[seam - size] != strip[seam + size - 1])
            mismatch[seam].append(wrong)
    costs = {(0, length): 0}
    best = None
    for size in range(length, target_len - 1, -1):
        for start in range(length - size + 1):
            end = start + size
            if (start, end) not in costs:
                continue
            cost = costs[start, end]
            if size == target_len:
                if strip[start:end] == target:
                    best = cost if best is None else min(best, cost)
                continue
            for fold_len in range(1, min(size // 2, size - target_len) + 1):
                for left, right, seam in ((start + fold_len, end, start + fold_len),
                                          (start, end - fold_len, end - fold_len)):
                    wrong = mismatch[seam][fold_len]
                    if wrong <= 1:
                        value = cost + 1 + wrong
                        costs[left, right] = min(costs.get((left, right), value), value)
    return best if best is not None else -1
