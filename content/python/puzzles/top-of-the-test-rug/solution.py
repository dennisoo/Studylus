def visible_cells_per_layer(layers):
    if not layers:
        return []
    visible = []
    opaque = set()
    seen = set()
    for row in reversed(layers.split('/')):
        count = 0
        for j, value in enumerate(row):
            if value == '-':
                opaque.add(j)
            elif value != '.' and j not in opaque and (j, value) not in seen:
                seen.add((j, value))
                count += 1
        visible.append(count)
    return visible[::-1]
