def most_meetings(meetings):
    count = 0
    free_from = 0
    for start, end in sorted(meetings, key=lambda meeting: meeting[1]):
        if start >= free_from:
            count += 1
            free_from = end
    return count
