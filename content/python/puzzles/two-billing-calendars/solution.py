def exclusive_streak_charge(days, first_block, second_block):
    from math import lcm

    period = lcm(2 * first_block, 3 * second_block)
    states = []
    for day in range(period):
        first = (day + 1) // first_block % 2 == 0
        second = (day - 1) // second_block % 3 < 2
        states.append(0 if first == second else 1 if first else 2)

    def charge(window, previous=0, streak=0):
        total = 0
        for state in window:
            streak = (streak + 1 if state == previous else 1) if state else 0
            total += streak
            previous = state
        return total, previous, streak

    full, tail = divmod(days, period)
    if not full:
        return charge(states[:tail])[0]
    first_charge, previous, streak = charge(states)
    steady = charge(states, previous, streak)[0]
    last_charge = charge(states[:tail], previous, streak)[0]
    return first_charge + (full - 1) * steady + last_charge
