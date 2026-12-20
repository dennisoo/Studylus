def min_caption_lines(text):
    words = text.split()
    count = len(words)
    limit = count + 1
    best = [[limit, limit] for _ in words] + [[0, 0]]
    for start in range(count - 1, -1, -1):
        for turn, width in enumerate((3, 5)):
            length = -1
            for end in range(start, count):
                length += len(words[end]) + 1
                if length > width:
                    break
                best[start][turn] = min(best[start][turn], 1 + best[end + 1][1 - turn])
                if words[end] == '!':
                    break
    return best[0][0] if best[0][0] < limit else -1
