def train(points, labels, max_rounds):
    w1, w2, b = 0, 0, 0
    for _ in range(max_rounds):
        corrections = 0
        for (x1, x2), label in zip(points, labels):
            if label * (w1 * x1 + w2 * x2 + b) <= 0:
                w1, w2, b = w1 + label * x1, w2 + label * x2, b + label
                corrections += 1
        if corrections == 0:
            break
    return w1, w2, b
