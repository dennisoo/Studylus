def gate_passes(events):
    passes = 2
    sent = []
    for item in events:
        if item == '.':
            passes = 2
        elif item == '#':
            passes = 0
        elif passes:
            sent.append(item)
            passes -= 1
    return ''.join(sent)
