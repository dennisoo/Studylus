def notices(values):
    seen = set()
    output = []
    for i, value in enumerate(values):
        if value == 0:
            seen.clear()
            continue
        if -value in seen:
            output.append(i)
        seen.add(value)
    return output
