def proof(text):
    import re

    offending = []
    number = 0
    for sentence in re.split(r'[.!?]', text):
        words = re.findall(r'[A-Za-z]+', sentence)
        if words:
            number += 1
            if words[0][0].lower() != words[-1][0].lower():
                offending.append(number)
    return offending
