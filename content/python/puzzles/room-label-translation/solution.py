def valid_replacements(source, target, pool):
    if len(source) != len(target):
        return ''
    fields = []
    active = False
    slash_run = 0
    slots = []
    for current, expected in zip(source, target, strict=True):
        if current == '|' or expected == '|':
            if current != expected:
                return ''
            fields.append(slots)
            active, slash_run, slots = False, 0, []
            continue
        if current == '?' and active:
            slots.append(expected)
        elif current != expected:
            return ''
        if current == ':' and slash_run % 2 == 0:
            active = True
        slash_run = slash_run + 1 if current == '\\' else 0
    fields.append(slots)
    return ''.join(
        letter for letter in sorted(set(pool))
        if all(sum(symbol != letter for symbol in row) <= 1 for row in fields)
    )
