def fewest_sign_steps(grid, signs):
    from collections import deque

    if not signs:
        return 0
    rows = grid.split('/')
    if not rows[0] or rows[0][0] == '#':
        return -1
    cells = {(r, c): value for r, row in enumerate(rows)
             for c, value in enumerate(row) if value != '#'}
    home = (0, 0)
    begin = int(cells[home] == signs[0])
    waiting = deque([(None, home, begin, 0)])
    seen = {(None, home, begin)}
    while waiting:
        previous, current, stage, distance = waiting.popleft()
        if stage == len(signs):
            return distance
        r, c = current
        for step in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if step not in cells or step == previous:
                continue
            advanced = stage + (cells[step] == signs[stage])
            key = (current, step, advanced)
            if key not in seen:
                seen.add(key)
                waiting.append((*key, distance + 1))
    return -1
