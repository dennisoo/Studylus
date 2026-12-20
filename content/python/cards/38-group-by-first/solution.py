def group_by_first(words):
    groups = {}
    for word in words:
        if not word:
            continue
        groups.setdefault(word[0], []).append(word)
    return groups
