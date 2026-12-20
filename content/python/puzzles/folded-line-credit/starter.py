def accepted_lines(lines, width):
    out = []
    earns = False
    for line in lines:
        trimmed = line.strip(' ')
        if not trimmed:
            earns = False
            continue
        if len(trimmed) + earns >= width:
            out.append(trimmed)
        earns = line.startswith(' ')
    return out
