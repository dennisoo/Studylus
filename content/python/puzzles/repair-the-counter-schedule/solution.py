def clipped_schedule_sum(start, step, count):
    def lane(first, stride, length, lower, upper):
        if not length:
            return 0
        if stride < 0:
            first += (length - 1) * stride
            stride = -stride
        if stride == 0:
            return length * min(upper, max(lower, first))

        def threshold(value):
            return min(length, max(0, (value - first + stride - 1) // stride))

        lo, hi = threshold(lower), threshold(upper)
        middle = (hi - lo) * (2 * first + (lo + hi - 1) * stride) // 2
        return lo * lower + middle + (length - hi) * upper

    return lane(start, 2 * step, (count + 1) // 2, 0, 4) + lane(
        start + step, 2 * step, count // 2, 2, 9
    )
