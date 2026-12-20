def plates(left, right, taps):
    rings = [left, right]
    pos = [0, 0]
    for key in taps:
        side = int(key == "R")
        ring = rings[side]
        blocked = rings[1 - side][pos[1 - side]]
        for step in range(1, len(ring) + 1):
            target = (pos[side] + step) % len(ring)
            if ring[target] != blocked:
                pos[side] = target
                break
    return left[pos[0]] + right[pos[1]]
