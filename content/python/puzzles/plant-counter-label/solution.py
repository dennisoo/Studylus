def labels(pots):
    due = "A"
    added = []
    for mark in pots:
        if mark == ".":
            mark = due
            added.append(mark)
        due = "B" if mark == "A" else "A"
    return "".join(added)
