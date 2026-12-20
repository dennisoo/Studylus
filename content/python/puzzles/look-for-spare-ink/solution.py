def find_spare_ink(word, letters):
    if len(word) < 3 or word[0] != word[-1]:
        return []
    for i, letter in enumerate(letters):
        for j in range(1, len(word) - 1):
            changed = word[1:j] + letter + word[j + 1:-1]
            if letter != word[j] and changed.count(word[0]) == 1:
                return [i, j]
    return []
