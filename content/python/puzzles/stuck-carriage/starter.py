def render_carriage(text):
    last = None
    output = []
    for char in text:
        if char == '/':
            output.append(char)
            last = None
        elif char == '=':
            if last is not None:
                output.append(last)
            else:
                output.append(char)
        else:
            output.append(char)
            last = char
    return ''.join(output)
