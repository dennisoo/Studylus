def notes(events):
    kept = []
    boundaries = []
    for event in events:
        if event not in ("[", "]", "!"):
            kept.append(event)
        elif event == "[":
            boundaries.append(len(kept))
        elif boundaries:
            start = boundaries.pop()
            if event == "!":
                del kept[start:]
    return kept
