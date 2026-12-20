def recorded_samples(commands):
    waiting = recorded = 0
    for action in commands:
        if action == 'p':
            waiting = 2
        elif waiting:
            waiting -= 1
        else:
            recorded += 1
    return recorded
