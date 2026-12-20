w = 4.0
for _ in range(3):
    slope = 2 * (w - 3)
    w = w - 1.5 * slope
    print(w, (w - 3) ** 2)
