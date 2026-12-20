def count_truthy(values):
    count = 0
    for value in values:
        if value:
            count += 1
    return count
