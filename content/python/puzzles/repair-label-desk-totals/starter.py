def printed_pages(commands):
    pending = printed = 0
    for command in commands:
        if command == 'p':
            pending += 1
            if pending == 3:
                printed += 3
                pending = 0
        elif command == '+':
            printed += pending
            pending = 0
        else:
            printed += pending
            pending = 0
    return printed
