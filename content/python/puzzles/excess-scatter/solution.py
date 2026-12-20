def item_positions(requests):
    items = list(range(5))
    result = []
    for value in requests:
        position = items.index(value)
        result.append(position)
        items.pop(position)
        if position % 2:
            items.append(value)
        else:
            items.insert(0, value)
    return result
