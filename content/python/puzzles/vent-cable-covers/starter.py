def min_patch_cost(strip):
    size = len(strip)
    price = [size + 1] * size + [0]
    for i in range(size - 1, -1, -1):
        if strip[i] != 'x':
            price[i] = price[i + 1]
        for width in (2, 3):
            piece = strip[i:i + width]
            if (len(piece) == width and '#' not in piece and 'x' in piece
                    and (width == 2 or piece[1] == '.') and strip[i] == 'x'):
                price[i] = min(price[i], width + price[i + width])
    return price[0] if price[0] <= size else -1
