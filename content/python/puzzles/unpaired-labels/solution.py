def first_unopened_close(labels):
    opened = set()
    for i, letter in enumerate(labels):
        if letter.islower():
            opened.add(letter)
        elif letter.lower() not in opened:
            return i
        else:
            opened.remove(letter.lower())
    return -1
