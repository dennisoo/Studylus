def cross(start, end, step):
    if end < start:
        return (-start) // step - (-end) // step
    return end // step - start // step
