def samples(log):
    start = None
    count = 0
    for minute, action in enumerate(log):
        if action == "D":
            start = minute
        elif action == "P" and start is not None and minute - start in (2, 3):
            count += 1
            start = None
    return count
