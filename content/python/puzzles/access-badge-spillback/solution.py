def free_places_after_commands(commands, capacity):
    from collections import deque
    from heapq import heappop, heappush

    waiting = deque()
    arrived = deque()
    pending = {}
    priorities = []
    result = []
    for i, command in enumerate(commands):
        if command > 0 and command <= capacity:
            pending[i] = command
            waiting.append(i)
            heappush(priorities, (-command, i))
            capacity -= command
        elif command == 0:
            while waiting and waiting[0] not in pending:
                waiting.popleft()
            if waiting:
                arrived.append(pending.pop(waiting.popleft()))
        elif command == -1:
            while priorities and priorities[0][1] not in pending:
                heappop(priorities)
            if priorities:
                _, group = heappop(priorities)
                capacity += pending.pop(group)
        elif command == -2 and arrived:
            capacity += arrived.popleft()
        result.append(capacity)
    return result
