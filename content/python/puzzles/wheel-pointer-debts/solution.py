def turn_positions(ring, commands):
    position = debt = 0
    result = []
    for action in commands:
        if action == 's':
            position = (position + 1) % len(ring)
            debt += 1
        else:
            target = (position + debt + 1) % len(ring)
            if ring[target] == '#':
                result.append(-1)
            else:
                position, debt = target, 0
                result.append(position)
    return result
