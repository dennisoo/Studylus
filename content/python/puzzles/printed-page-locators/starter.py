def loc(refs, page):
    current = None
    out = []
    for ref in refs.split():
        number, line = ref.split(".")
        if number:
            current = int(number)
        if current and current == page:
            out.append(int(line))
    return out
