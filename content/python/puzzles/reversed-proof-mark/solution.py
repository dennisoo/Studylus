def decode_proof_marks(text):
    output = []
    i = 0
    while i < len(text):
        if text.startswith('~~', i):
            output.append('~')
            i += 2
        elif text[i] == '~' and i + 2 < len(text) and '~' not in text[i + 1:i + 3]:
            output.extend((text[i + 2], text[i + 1]))
            i += 3
        else:
            output.append(text[i])
            i += 1
    return ''.join(output)
