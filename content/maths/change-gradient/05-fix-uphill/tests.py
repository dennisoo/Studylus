def run(mod, case):
    case("find_low(lambda w: (w - 3) ** 2, 0, 0.1, 100)", lambda: mod.find_low(lambda w: (w - 3) ** 2, 0, 0.1, 100), 3.0)
    case("find_low(lambda w: (w - 3) ** 2, -10, 0.25, 40)", lambda: mod.find_low(lambda w: (w - 3) ** 2, -10, 0.25, 40), 3.0)
    case("find_low(lambda w: (w + 2) ** 2 + 1, 5, 0.3, 50)", lambda: mod.find_low(lambda w: (w + 2) ** 2 + 1, 5, 0.3, 50), -2.0)
    case("find_low(lambda w: (w - 3) ** 2, 4, 0.1, 0)", lambda: mod.find_low(lambda w: (w - 3) ** 2, 4, 0.1, 0), 4)
    case("find_low(lambda w: (w - 3) ** 2, 4, 0, 10)", lambda: mod.find_low(lambda w: (w - 3) ** 2, 4, 0, 10), 4.0)
    case("find_low(lambda w: (w - 3) ** 2, 4, 0.1, 1)", lambda: mod.find_low(lambda w: (w - 3) ** 2, 4, 0.1, 1), 3.8)
