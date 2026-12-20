def run(mod, case):
    case("needle(4, 3)", lambda: mod.needle(4, 3), 1)
    case("needle(-1, 4)", lambda: mod.needle(-1, 4), 0)
    case("needle(0, 1)", lambda: mod.needle(0, 1), 0)
    case("needle(3, 4)", lambda: mod.needle(3, 4), 3)
    case("needle(4, 4)", lambda: mod.needle(4, 4), 3)
    case("needle(-5, 4)", lambda: mod.needle(-5, 4), 3)
    case("needle(-8, 4)", lambda: mod.needle(-8, 4), 0)
    case("needle(10, 3)", lambda: mod.needle(10, 3), 1)
