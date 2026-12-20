def slope_at(f, x, h):
    return round((f(x + h) - f(x - h)) / (2 * h), 3)
