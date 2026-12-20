def run(mod, case):
    case("tick(-5, 3, -3, 1)", lambda: mod.tick(-5, 3, -3, 1), 3)
    case("tick(0, 2, 2, 2)", lambda: mod.tick(0, 2, 2, 2), 4)
    case("tick(-2, 3, 1, 0)", lambda: mod.tick(-2, 3, 1, 0), 0)
    case("tick(6, 3, -9, 4)", lambda: mod.tick(6, 3, -9, 4), 9)
    case("tick(-9, 3, -8, -7)", lambda: mod.tick(-9, 3, -8, -7), -6)
    case("tick(-1, 1, -1, 0)", lambda: mod.tick(-1, 1, -1, 0), 1)
    case("tick(4, 2, 7, 30)", lambda: mod.tick(4, 2, 7, 30), 6)
