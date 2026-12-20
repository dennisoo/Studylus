def slope_at(f, x, h):
    return (f(x + h) - f(x - h)) / (2 * h)


def error(w):
    return (w - 3) ** 2


w = 0.0
rate = 0.2
for _ in range(4):
    slope = slope_at(error, w, 0.001)
    w = w - rate * slope
    print(round(w, 3))
