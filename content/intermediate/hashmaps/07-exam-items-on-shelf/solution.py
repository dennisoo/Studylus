def items_on_shelf(moves, shelf):
    location = {}
    for item, place in moves:
        location[item] = place
    count = 0
    for place in location.values():
        if place == shelf:
            count += 1
    return count
