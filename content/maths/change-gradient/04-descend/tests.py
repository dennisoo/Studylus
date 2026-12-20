def run(mod, case):
    case("descend(lambda w: 2 * (w - 3), 0, 0.25, 3)", lambda: mod.descend(lambda w: 2 * (w - 3), 0, 0.25, 3), [0, 1.5, 2.25, 2.625])
    case("descend(lambda w: 2 * (w - 3), 5, 0, 3)", lambda: mod.descend(lambda w: 2 * (w - 3), 5, 0, 3), [5, 5, 5, 5])
    case("descend(lambda w: 2 * (w - 3), 5, 0.25, 0)", lambda: mod.descend(lambda w: 2 * (w - 3), 5, 0.25, 0), [5])
    case("descend(lambda w: 2 * (w - 3), -4, 0.25, 2)", lambda: mod.descend(lambda w: 2 * (w - 3), -4, 0.25, 2), [-4, -0.5, 1.25])
    case("descend(lambda w: 2 * (w - 3), 4, 1.5, 3)", lambda: mod.descend(lambda w: 2 * (w - 3), 4, 1.5, 3), [4, 1.0, 7.0, -5.0])
    case("descend(lambda w: 2 * (w - 3), 6, 0.25, 2)", lambda: mod.descend(lambda w: 2 * (w - 3), 6, 0.25, 2), [6, 4.5, 3.75])
    case("descend(lambda w: 2 * (w - 3), 0, 0.1, 10)", lambda: mod.descend(lambda w: 2 * (w - 3), 0, 0.1, 10), [0, 0.6, 1.08, 1.464, 1.771, 2.017, 2.214, 2.371, 2.497, 2.597, 2.678])
    case("descend(lambda w: 1, 0, 0.5, 2)", lambda: mod.descend(lambda w: 1, 0, 0.5, 2), [0, -0.5, -1.0])
