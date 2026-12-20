def min_caption_lines(text):
    from collections import deque

    words = text.split()
    waiting = deque([(0, 0)])
    seen = {(0, 0)}
    while waiting:
        index, lines = waiting.popleft()
        if index == len(words):
            return lines
        width = 3 if index % 2 == 0 else 5
        fit = -1
        for stop in range(index, len(words)):
            fit += len(words[stop]) + 1
            if fit > width:
                break
            state = (stop + 1, (lines + 1) % 2)
            if state not in seen:
                seen.add(state)
                waiting.append((stop + 1, lines + 1))
            if words[stop] == '!':
                break
    return -1
