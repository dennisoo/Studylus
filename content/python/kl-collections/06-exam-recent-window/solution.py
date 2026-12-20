from collections import deque


def recent_window(items, limit):
    if limit <= 0:
        return []
    return list(deque(items, maxlen=limit))
