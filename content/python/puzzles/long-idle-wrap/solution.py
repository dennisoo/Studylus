def finish_ticks(arrivals):
    wait = (0, 0, 3, 2, 1)
    result = []
    previous = None
    for arrival in arrivals:
        idle = previous is None or previous < arrival
        earliest = arrival + 2 if idle else previous + 1
        previous = earliest + wait[earliest % 5]
        result.append(previous)
    return result
