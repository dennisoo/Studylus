def first_echo_index(text):
    for i in range(3, len(text)):
        old, middle, other, current = text[i - 3:i + 1]
        if current == old and len({current, middle, other}) == 3:
            return i
    return -1
