def count_shared_stop_pairs(grid):
    if not grid:
        return 0
    rows = grid.split('/')
    destinations = [(len(rows), 'edge')] * len(rows[0])
    counts = {}
    total = 0
    for r in range(len(rows) - 1, -1, -1):
        for c, tile in enumerate(rows[r]):
            if tile in '#x':
                destinations[c] = (r, tile)
            elif tile == 'i':
                key = destinations[c]
                total += counts.get(key, 0)
                counts[key] = counts.get(key, 0) + 1
    return total
