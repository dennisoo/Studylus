def peak_active_labels(labels, gap):
    if not labels:
        return 0, -1
    change = [0] * (len(labels) + 1)
    last = {}
    for i, label in enumerate(labels):
        change[i] += 1
        change[i + 1] -= 1
        earlier = last.get(label)
        if earlier is not None and 1 < i - earlier <= gap:
            change[earlier + 1] += 1
            change[i] -= 1
        last[label] = i
    active = best = 0
    position = -1
    for i, delta in enumerate(change[:-1]):
        active += delta
        if active > best:
            best, position = active, i
    return best, position
