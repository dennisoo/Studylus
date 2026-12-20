def step(w, slope, rate):
    return w - rate * slope


w = 5
for _ in range(3):
    slope = 2 * (w - 3)
    w = step(w, slope, 0.25)
    print(w)
