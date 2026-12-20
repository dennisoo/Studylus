def count_balanced_bars(text):
    from collections import Counter

    balance_hits = Counter()
    same_level = Counter()
    balance = slashes = answer = 0
    visible = True
    for char in text:
        if char == "'":
            visible = not visible
        elif visible and char == ':':
            balance += 1
        elif visible and char == '/':
            balance -= 1
            slashes += 1
        elif visible and char == '|':
            key = (balance, slashes)
            answer += balance_hits[balance] - same_level[key]
            balance_hits[balance] += 1
            same_level[key] += 1
    return answer
