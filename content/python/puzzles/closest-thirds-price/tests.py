def run(mod, case):
    case("tune(3, 5, 3, 5)", lambda: mod.tune(3, 5, 3, 5), 2)
    case("tune(2, -9, 2, 7)", lambda: mod.tune(2, -9, 2, 7), 0)
    case("tune(1, 5, 1, 9)", lambda: mod.tune(1, 5, 1, 9), 5)
    case("tune(3, -5, 1, 1)", lambda: mod.tune(3, -5, 1, 1), -1)
    case("tune(2, -1, 2, -1)", lambda: mod.tune(2, -1, 2, -1), 0)
    case("tune(20, 600, 1, 0)", lambda: mod.tune(20, 600, 1, 0), 30)
    case("tune(2, -8, 2, -2)", lambda: mod.tune(2, -8, 2, -2), -1)
