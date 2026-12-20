def run(mod, case):
    case("spill(1, 7, 5)", lambda: mod.spill(1, 7, 5), (7, 8))
    case("spill(0, 1, 3)", lambda: mod.spill(0, 1, 3), (1, 2))
    case("spill(0, 0, 0)", lambda: mod.spill(0, 0, 0), (0, 0))
    case("spill(3, 3, 4)", lambda: mod.spill(3, 3, 4), (3, 16))
    case("spill(1, 8, 3)", lambda: mod.spill(1, 8, 3), (1, 7))
    case("spill(2, 20, 0)", lambda: mod.spill(2, 20, 0), (2, 0))
    case("spill(0, 1, 100000000)", lambda: mod.spill(0, 1, 100000000), (0, 100000000))
