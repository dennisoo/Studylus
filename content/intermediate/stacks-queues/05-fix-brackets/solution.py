def is_balanced(text):
    pairs = {")": "(", "]": "["}
    waiting = []
    for char in text:
        if char in "([":
            waiting.append(char)
        elif char in pairs and (not waiting or waiting.pop() != pairs[char]):
            return False
    return not waiting
