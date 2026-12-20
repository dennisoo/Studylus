def free_slot_reports(commands):
    size = 20000
    tree = [0] + [i & -i for i in range(1, size + 1)]
    booked = set()
    reports = []
    for command in commands:
        if command < 0:
            slot = -command
            if slot not in booked:
                booked.add(slot)
                while slot <= size:
                    tree[slot] -= 1
                    slot += slot & -slot
            continue
        free = size - len(booked)
        rank = command or free
        if not 1 <= rank <= free:
            reports.append(0)
            continue
        index = 0
        bit = 1 << (size.bit_length() - 1)
        while bit:
            nxt = index + bit
            if nxt <= size and tree[nxt] < rank:
                rank -= tree[nxt]
                index = nxt
            bit >>= 1
        reports.append(index + 1)
    return reports
