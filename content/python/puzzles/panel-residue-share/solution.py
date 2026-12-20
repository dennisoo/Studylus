def largest_differing_multiple(budget, step):
    candidate = budget - budget % step
    if candidate % 10 != budget % 10:
        return candidate
    if step % 10 and candidate >= step:
        return candidate - step
    return -1
