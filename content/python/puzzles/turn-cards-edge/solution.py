def return_turn(size, moves):
    pos = first = 0
    for number, move in enumerate(moves, 1):
        laps, pos = divmod(pos + move, size)
        if laps:
            direction = 1 if laps > 0 else -1
            if first and first != direction:
                return number
            first = direction
    return 0
