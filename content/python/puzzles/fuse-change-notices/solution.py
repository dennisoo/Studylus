def notices(readings):
    shown = "0"
    previous = None
    changes = []
    for level in readings:
        if level == "-":
            continue
        if level < shown or (level > shown and previous == level):
            changes.append(level)
            shown = level
        previous = level
    return "".join(changes)
