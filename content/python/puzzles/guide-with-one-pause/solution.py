def pause(route, cues):
    valid = set()
    for i, stop in enumerate(route):
        visit = route[:i] + stop + route[i:]
        if all(c == '.' or c == v for c, v in zip(cues, visit)):
            valid.add(stop)
    return len(valid)
