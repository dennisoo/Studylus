def flag(text):
    pieces = []
    marked = False
    for i, char in enumerate(text):
        pieces.append(char)
        if char == "/":
            marked = False
        if char == ":" and not marked:
            left = i > 0 and text[i - 1] == ":"
            right = text[i + 1:i + 2] == ":"
            if not left and not right:
                pieces.append("|")
                marked = True
    return "".join(pieces)
