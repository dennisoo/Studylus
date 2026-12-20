def run(mod, case):
    case("spots(8, 2, 2, 2)", lambda: mod.spots(8, 2, 2, 2), 2)
    case("spots(6, -2, 1, 7)", lambda: mod.spots(6, -2, 1, 7), 0)
    case("spots(1, 0, 0, 0)", lambda: mod.spots(1, 0, 0, 0), 1)
    case("spots(7, 0, 3, 100)", lambda: mod.spots(7, 0, 3, 100), 0)
    case("spots(9, 2, 0, 0)", lambda: mod.spots(9, 2, 0, 0), 1)
    case("spots(7, -2, 2, 3)", lambda: mod.spots(7, -2, 2, 3), 3)
    case("spots(10, 4, 8, 1000000000)", lambda: mod.spots(10, 4, 8, 1000000000), 5)
