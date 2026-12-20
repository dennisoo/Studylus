def second_largest(numbers, fallback=0):
    unique = sorted(set(numbers))
    if len(unique) < 2:
        return fallback
    return unique[-2]
