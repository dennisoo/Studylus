from collections import deque


def finish_order(jobs, limit):
    line = deque(jobs)
    finished = []
    while line:
        name, pages = line.popleft()
        if pages > limit:
            line.append([name, pages - limit])
        else:
            finished.append(name)
    return finished
