def shutters(ticks):
    opened = last = "."
    out = []
    for key in ticks:
        if opened != ".":
            if key in (opened, "X"):
                opened = "."
        elif key != ".":
            other = "B" if last == "A" else "A"
            opened = other if key == "X" else key
            last = opened
        out.append(opened)
    return "".join(out)
