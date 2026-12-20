def longest_repeated_prefix(text):
    size = len(text)
    matches = [0] * size
    left = right = 0
    for i in range(1, size):
        if i < right:
            matches[i] = min(right - i, matches[i - left])
        while i + matches[i] < size and text[matches[i]] == text[i + matches[i]]:
            matches[i] += 1
        if i + matches[i] > right:
            left, right = i, i + matches[i]
    best = max(matches, default=0)
    if not best or matches.count(best) != 1:
        return ''
    other = matches.index(best)
    if other < best:
        return ''
    return text[:best]
