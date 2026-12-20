def rises(base, words):
    answer = 0
    previous = None
    for word in words:
        size = 0
        while size < min(len(base), len(word)) and base[size] == word[size]:
            size += 1
        letter = word[size:size + 1]
        if previous is not None and size > previous[0] and letter != previous[1]:
            answer += 1
        previous = size, letter
    return answer
