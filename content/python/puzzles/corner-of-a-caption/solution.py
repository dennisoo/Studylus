def centered_substring(text, first, last):
    size = len(text)
    for width in range(2, size + 1):
        gap = size - width
        for start in range(gap // 2, (gap + 1) // 2 + 1):
            piece = text[start:start + width]
            index = piece.find(first)
            if index >= 0 and piece.find(last, index + 1) >= 0:
                return piece
    return ''
