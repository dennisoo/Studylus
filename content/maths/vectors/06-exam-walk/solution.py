def walk(steps, start):
    position = list(start)
    for step in steps:
        position = [p + s for p, s in zip(position, step)]
    return position
