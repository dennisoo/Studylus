def ink(text):
    remembered = ''
    count = 0
    for char in text:
        if char.isascii() and char.isalpha():
            if remembered and char.isupper() != remembered.isupper():
                count += 1
            remembered = char
        elif char != ' ':
            remembered = ''
    return count
