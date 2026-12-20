def shade(top, base):
    found = []
    for color in sorted(set(top + base)):
        if top.replace(color, '') == base.replace(color, ''):
            found.append(color)
    return ''.join(found)
