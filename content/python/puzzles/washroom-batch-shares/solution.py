def remaining_work(work_a, work_b, ticks):
    def preferred(elapsed):
        cycles, tail = divmod(elapsed, 12)
        return 3 * cycles + sum(i <= tail for i in (3, 6, 9))

    low, high = 0, ticks
    while low < high:
        middle = (low + high) // 2
        second = preferred(middle)
        if middle - second >= work_a or second >= work_b:
            high = middle
        else:
            low = middle + 1
    second = preferred(low)
    left = max(0, work_a - (low - second))
    right = max(0, work_b - second)
    return [
        max(0, left - (ticks - low)),
        max(0, right - (ticks - low - ticks // 4 + low // 4)),
    ]
