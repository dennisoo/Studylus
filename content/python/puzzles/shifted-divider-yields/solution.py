def alternating_multiple_sum(step_a, step_b, low, high):
    from math import lcm

    step = lcm(step_a, step_b)
    first, last = (low + step - 1) // step, high // step
    if first > last:
        return 0
    pairs, extra = divmod(last - first + 1, 2)
    return step * (extra * last - pairs)
