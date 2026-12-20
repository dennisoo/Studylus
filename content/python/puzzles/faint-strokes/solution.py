def replace_underscores(text):
    result = []
    for i, char in enumerate(text):
        if char == '_':
            left = text[i - 1] if i > 0 else ''
            right = text[i + 1:i + 2]
            if not (
                left.isascii() and left.isalpha()
                and right.isascii() and right.isalpha()
                and left.lower() == right.lower()
            ):
                char = '.'
        result.append(char)
    return ''.join(result)
