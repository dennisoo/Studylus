def run(mod, case):
    case("edges(3, 5, 1, 2)", lambda: mod.edges(3, 5, 1, 2), 1)
    case("edges(1, 1, 0, 0)", lambda: mod.edges(1, 1, 0, 0), 6)
    case("edges(3, 3, 1, 1)", lambda: mod.edges(3, 3, 1, 1), 6)
    case("edges(1, 4, 0, 0)", lambda: mod.edges(1, 4, 0, 0), 3)
    case("edges(2, 4, 0, 1)", lambda: mod.edges(2, 4, 0, 1), 2)
    case("edges(4, 5, 3, 4)", lambda: mod.edges(4, 5, 3, 4), 1)
    case("edges(5, 5, 2, 1)", lambda: mod.edges(5, 5, 2, 1), 2)
