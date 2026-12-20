def assign_seats(commands, seat_count):
    from collections import deque
    from heapq import heappop, heappush

    waiting = deque()
    free = list(range(seat_count))
    occupied = []
    eligible = 0
    result = []
    for command in commands:
        if command == '?':
            eligible = len(waiting)
        elif command == '+':
            if eligible and free:
                seat = heappop(free)
                heappush(occupied, seat)
                result.append(waiting.popleft() + str(seat))
                eligible -= 1
        elif command == '-':
            if occupied:
                heappush(free, heappop(occupied))
        else:
            waiting.append(command)
    return result
