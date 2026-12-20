def count_rebate_windows(weights):
    from collections import deque

    maxima = deque()
    start = total = count = 0
    for end, value in enumerate(weights):
        total += value
        while maxima and weights[maxima[-1]] <= value:
            maxima.pop()
        maxima.append(end)
        while total - weights[maxima[0]] >= 5:
            total -= weights[start]
            if maxima[0] == start:
                maxima.popleft()
            start += 1
        count += end - start + 1
    return count
