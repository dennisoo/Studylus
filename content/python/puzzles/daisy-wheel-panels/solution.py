def count_rotated_panel_pairs(grid):
    from collections import Counter

    def normalize(points):
        first_x = min(x for x, _ in points)
        first_y = min(y for _, y in points)
        return tuple(sorted((x - first_x, y - first_y) for x, y in points))

    pieces = {}
    for y, row in enumerate(grid.split('/')):
        for x, label in enumerate(row):
            if label != '.':
                pieces.setdefault(label, []).append((x, y))
    counts = Counter()
    quarter_turns = {}
    for points in pieces.values():
        half = normalize([(-x, -y) for x, y in points])
        orient = min(normalize(points), half)
        turn_a = normalize([(-y, x) for x, y in points])
        turn_b = normalize([(y, -x) for x, y in points])
        counts[orient] += 1
        quarter_turns[orient] = min(turn_a, turn_b)
    ordered_pairs = sum(counts[quarter_turns[key]] * amount
                        - (amount if key == quarter_turns[key] else 0)
                        for key, amount in counts.items())
    return ordered_pairs // 2
