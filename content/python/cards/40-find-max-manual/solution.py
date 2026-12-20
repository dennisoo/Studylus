def find_max(numbers, fallback=0):
    if not numbers:
        return fallback
    best = numbers[0]
    for n in numbers[1:]:
        if n > best:
            best = n
    return best
