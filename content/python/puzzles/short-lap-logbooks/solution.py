def first_valid_lap(readings, bounds):
    size = len(readings)
    for step in (1, -1):
        for start in range(size):
            limit_hit = False
            for i, value in enumerate(readings):
                location = (start + i * step) % size
                low, high = bounds[2 * location:2 * location + 2]
                if not low <= value <= high:
                    break
                limit_hit |= value in (low, high)
            else:
                if limit_hit:
                    return [step, start]
    return []
