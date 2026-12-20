def first_pod_seat(seats):
    for i in range(len(seats) - 2):
        if seats[i:i + 3] == '.#.':
            if not (i > 0 and i + 3 < len(seats)
                    and seats[i - 1] == seats[i + 3] == 'x'):
                return i
    return -1
