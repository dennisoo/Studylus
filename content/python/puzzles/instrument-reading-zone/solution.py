def needle(tick, width):
    band, column = divmod(tick, width)
    return width - 1 - column if band % 2 else column
