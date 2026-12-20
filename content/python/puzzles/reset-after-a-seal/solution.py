def rejected_reading_indices(readings):
    total = 0
    limit = 5
    rejected = []
    for i, value in enumerate(readings):
        if value == 0:
            total, limit = 0, 3
        elif total + value <= limit:
            total += value
        else:
            rejected.append(i)
    return rejected
