def first_above(numbers, limit, fallback=-1):
    for n in numbers:
        if n > limit:
            return n
    return fallback
