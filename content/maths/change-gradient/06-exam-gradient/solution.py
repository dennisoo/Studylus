def gradient(f, ws, h):
    slopes = []
    for i in range(len(ws)):
        up = list(ws)
        down = list(ws)
        up[i] += h
        down[i] -= h
        slopes.append(round((f(up) - f(down)) / (2 * h), 3))
    return slopes
