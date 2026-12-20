def grace(line, bells):
    from collections import deque

    waiting = deque(line)
    missed = set()
    served = []
    for present in bells:
        if not waiting:
            break
        ticket = waiting.popleft()
        if ticket == present:
            served.append(ticket)
        elif ticket not in missed:
            missed.add(present)
            waiting.append(ticket)
    return "".join(served)
