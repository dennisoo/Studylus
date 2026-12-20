def register_history(commands):
    current = 0
    remembered = None
    log = []
    for command in commands:
        if command == -1:
            if remembered is not None:
                current, remembered = remembered, current
        elif command != current:
            remembered, current = current, command
        log.append(current)
    return log
