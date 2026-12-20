def first_negative_index(numbers):
    for index, number in enumerate(numbers):
        if number < 0:
            return index
    return -1
