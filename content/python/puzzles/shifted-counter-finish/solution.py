def final_valid_value(steps, start, limit):
    current = start
    for step in steps:
        changed = current + step
        if not 0 <= changed <= limit:
            break
        current = changed
    return current
