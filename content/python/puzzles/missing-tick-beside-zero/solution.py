def tick(x, step, low, high):
    candidate = (x // step + 1) * step
    if low <= candidate <= high:
        return (high // step + 1) * step
    return candidate
