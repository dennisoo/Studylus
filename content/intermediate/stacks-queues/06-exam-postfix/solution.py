def evaluate_postfix(tokens):
    values = []
    for token in tokens:
        if token not in ("+", "-", "*"):
            values.append(token)
            continue
        right = values.pop()
        left = values.pop()
        if token == "+":
            values.append(left + right)
        elif token == "-":
            values.append(left - right)
        else:
            values.append(left * right)
    return values.pop()
