def new_alarm_masks(masks):
    previous = 0
    result = []
    for current in masks:
        new = current & ~previous
        if current & 3 == 3:
            new &= ~2
        result.append(new)
        previous = current
    return result
