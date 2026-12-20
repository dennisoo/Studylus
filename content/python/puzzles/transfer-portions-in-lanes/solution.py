def next_state(values, direction):
    if not values:
        return values, -direction
    following = list(values)
    size = len(values)
    for i, current in enumerate(values):
        target = (i + direction) % size
        if current > values[target]:
            following[i] -= 1
            following[target] += 1
    return tuple(following), -direction


def cycle_start_and_period(lanes):
    state = tuple(lanes), 1
    seen = {}
    tick = 0
    while state not in seen:
        seen[state] = tick
        state = next_state(*state)
        tick += 1
    return [seen[state], tick - seen[state]]
