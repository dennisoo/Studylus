from collections import deque


def serve_line(events):
    line = deque()
    served = []
    for event in events:
        if event != "next":
            line.append(event)
        elif line:
            served.append(line.popleft())
    return served
