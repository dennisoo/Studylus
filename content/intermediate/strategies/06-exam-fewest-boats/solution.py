def fewest_boats(weights, limit):
    order = sorted(weights)
    light = 0
    heavy = len(order) - 1
    boats = 0
    while light <= heavy:
        if order[light] + order[heavy] <= limit:
            light += 1
        heavy -= 1
        boats += 1
    return boats
