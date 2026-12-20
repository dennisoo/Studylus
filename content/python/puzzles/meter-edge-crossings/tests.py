def run(mod, case):
    case("cross(1, 6, 3)", lambda: mod.cross(1, 6, 3), 2)
    case("cross(6, 1, 3)", lambda: mod.cross(6, 1, 3), -1)
    case("cross(0, 0, 1)", lambda: mod.cross(0, 0, 1), 0)
    case("cross(-3, -8, 3)", lambda: mod.cross(-3, -8, 3), -1)
    case("cross(-8, 0, 4)", lambda: mod.cross(-8, 0, 4), 2)
    case("cross(4, -4, 4)", lambda: mod.cross(4, -4, 4), -2)
    case("cross(2, 1, 7)", lambda: mod.cross(2, 1, 7), 0)
