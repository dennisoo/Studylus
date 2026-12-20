def record_checkpoint_ids(commands):
    counts = [0] * 4
    record = 0
    result = []
    for command in commands:
        i = abs(command) - 1
        counts[i] = max(0, counts[i] + (1 if command > 0 else -1))
        if counts[i] > record:
            record = counts[i]
            result.append(i + 1)
    return result
