def stamp_rotation_log(stamps, commands):
    ring = list(stamps)
    current = 0
    log = []
    for event in commands:
        if event == '-':
            if ring:
                ring.pop(current)
                current = current % len(ring) if ring else 0
        elif event in '<>':
            if ring:
                current = (current + (1 if event == '>' else -1)) % len(ring)
        elif event not in ring:
            ring.insert(current + 1, event)
        log.append(ring[current] if ring else '.')
    return ''.join(log)
