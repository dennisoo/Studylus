def recorded_samples(commands):
    waiting = recorded = 0
    for action in commands:
        if action == 'p':
            waiting = 2
        else:
            waiting = max(waiting - 1, 0)
            if waiting == 0:
                recorded += 1
    return recorded
