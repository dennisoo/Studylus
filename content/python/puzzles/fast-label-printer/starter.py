def press(times, names):
    from heapq import heappop, heappush

    pending = {}
    wake = []
    ready = []
    printed = []
    i = minute = 0
    while i < len(times) or pending:
        if not pending:
            minute = times[i]
        while i < len(times) and times[i] == minute:
            name = names[i]
            first = pending.get(name, (i, i))[0]
            pending[name] = first, i
            heappush(wake, (minute + 2, first, name, i))
            i += 1
        while wake and wake[0][0] <= minute:
            _, first, name, revision = heappop(wake)
            if pending.get(name) == (first, revision):
                heappush(ready, (first, name, revision))
        while ready:
            first, label, revision = heappop(ready)
            if pending.get(label, (None,))[0] == first:
                printed.append(label)
                del pending[label]
                break
        else:
            future = [times[i]] if i < len(times) else []
            if wake:
                future.append(wake[0][0])
            minute = min(future)
            continue
        minute += 1
    return "".join(printed)
