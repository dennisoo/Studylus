points = [(1, 3), (2, 4), (3, 1), (4, 2)]
labels = [-1, -1, 1, 1]
w1, w2, b = 1, 1, -3
for round_number in range(1, 4):
    corrections = 0
    for (x1, x2), label in zip(points, labels):
        score = w1 * x1 + w2 * x2 + b
        if label * score <= 0:
            w1, w2, b = w1 + label * x1, w2 + label * x2, b + label
            corrections += 1
            print("moved:", w1, w2, b)
    print("round", round_number, "corrections:", corrections)
    if corrections == 0:
        break
