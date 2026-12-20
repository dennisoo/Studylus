def run_costs(readings):
    boundaries = []
    left = None
    in_run = False
    for value in readings:
        if value == -1:
            in_run = True
        else:
            if in_run:
                boundaries.append([value] if left is None else [left, value])
                in_run = False
            left = value
    if in_run:
        boundaries.append([] if left is None else [left])
    return [(sum(group), 10 * len(group) - sum(group)) for group in boundaries]


def min_shelf_fill_cost(readings):
    zero = ten = 0
    for low_cost, high_cost in run_costs(readings):
        zero, ten = min(zero, ten + 2) + low_cost, min(ten, zero + 2) + high_cost
    return min(zero, ten)
