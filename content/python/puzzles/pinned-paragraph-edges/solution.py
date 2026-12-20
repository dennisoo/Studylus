def first_bracket_body(text):
    start = None
    depth = 0
    for i, value in enumerate(text):
        if value == '[':
            if depth == 0:
                start = i
            depth += 1
        elif value == ']' and depth:
            depth -= 1
            if depth == 0:
                return text[start + 1:i]
        elif value == '|' and depth == 1:
            depth = 0
    return ''
