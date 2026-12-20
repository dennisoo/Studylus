def service_log(events):
    queued = [0, 0]
    shared = 0
    uses = [0, 0]
    output = []
    for command in events:
        if command in 'ab':
            queued[command == 'b'] += 1
        elif command == 'x':
            shared += 1
        else:
            free = [i for i in range(2) if not queued[i]]
            chosen = min(free, key=lambda i: (uses[i], i)) if free and shared else -1
            for i in range(2):
                if queued[i]:
                    output.append('ab'[i])
                    queued[i] -= 1
                elif chosen == i:
                    output.append('AB'[i])
                    uses[i] += 1
                    shared -= 1
    return ''.join(output)
