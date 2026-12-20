def best_pantry_start(path):
    best = (-1, 0)
    for start, tile in enumerate(path):
        if tile != '.':
            continue
        position, length, steps = start, 1, 0
        while True:
            back, next_length, walked = position, length, steps
            while back - next_length >= 0 and path[back - next_length] == '.':
                back -= next_length
                next_length = 3 - next_length
                walked += 1
            best = max(best, (walked, -start))
            if position + length >= len(path) or path[position + length] != '.':
                break
            position += length
            length = 3 - length
            steps += 1
    return -best[1] if best[0] >= 0 else -1
