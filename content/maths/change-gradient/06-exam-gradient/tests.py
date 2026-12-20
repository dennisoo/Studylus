def run(mod, case):
    case("gradient(lambda w: w[0] ** 2 + 3 * w[1], [2, 5], 0.001)", lambda: mod.gradient(lambda w: w[0] ** 2 + 3 * w[1], [2, 5], 0.001), [4.0, 3.0])
    case("gradient(lambda w: w[0] * w[1], [2, 3], 0.001)", lambda: mod.gradient(lambda w: w[0] * w[1], [2, 3], 0.001), [3.0, 2.0])
    case("gradient(lambda w: (w[0] - 3) ** 2, [4], 0.1)", lambda: mod.gradient(lambda w: (w[0] - 3) ** 2, [4], 0.1), [2.0])
    case("gradient(lambda w: w[0] ** 2 + w[1] ** 2, [-1, 2], 0.01)", lambda: mod.gradient(lambda w: w[0] ** 2 + w[1] ** 2, [-1, 2], 0.01), [-2.0, 4.0])
    case("gradient(lambda w: w[0] * w[1] * w[2], [1, 2, 3], 0.001)", lambda: mod.gradient(lambda w: w[0] * w[1] * w[2], [1, 2, 3], 0.001), [6.0, 3.0, 2.0])
    case("gradient(lambda w: 7, [], 0.1)", lambda: mod.gradient(lambda w: 7, [], 0.1), [])
    case("gradient(lambda w: w[0] ** 2 + w[1], [2, 1], 0.1)", lambda: mod.gradient(lambda w: w[0] ** 2 + w[1], [2, 1], 0.1), [4.0, 1.0])
    case("gradient(...) leaves ws unchanged", lambda: (lambda ws: (mod.gradient(lambda w: w[0] ** 2 + 3 * w[1], ws, 0.001), ws))([2, 5]), ([4.0, 3.0], [2, 5]))
