def still_inside(scans):
    inside = set()
    for name in scans:
        if name in inside:
            inside.remove(name)
        else:
            inside.add(name)
    return sorted(inside)
