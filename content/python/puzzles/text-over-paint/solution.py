def overlay_text(base, top, offset):
    spans = [(0, len(base))] if base else []
    if top:
        spans.append((offset, offset + len(top)))
    if not spans:
        return ''
    low = min(start for start, _ in spans)
    high = max(stop for _, stop in spans)
    visible = ['.'] * (high - low)
    for position, char in enumerate(base):
        visible[position - low] = char
    for position, char in enumerate(top, offset):
        if char != ' ':
            visible[position - low] = char
    return ''.join(visible)
