def type_keys(keys):
    typed = []
    for key in keys:
        if key != "undo":
            typed.append(key)
        elif typed:
            typed.pop()
    return "".join(typed)
