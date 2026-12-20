def run(mod, case):
    case("meet((4, 1, 3), (3, 1, 2))", lambda: mod.meet((4, 1, 3), (3, 1, 2)), 1)
    case("meet((3, 2, 2), (3, 2, 2))", lambda: mod.meet((3, 2, 2), (3, 2, 2)), 2)
    case("meet((1, 0, 1), (1, 0, 1))", lambda: mod.meet((1, 0, 1), (1, 0, 1)), 0)
    case("meet((4, 0, 0), (3, 1, 3))", lambda: mod.meet((4, 0, 0), (3, 1, 3)), -1)
    case("meet((3, 0, 1), (2, 0, 2))", lambda: mod.meet((3, 0, 1), (2, 0, 2)), -1)
    case("meet((4, 2, 2), (6, 4, 2))", lambda: mod.meet((4, 2, 2), (6, 4, 2)), 10)
    case("meet((3, 2, 2), (4, 2, 3))", lambda: mod.meet((3, 2, 2), (4, 2, 3)), 2)
    case("meet((4, 0, 2), (4, 2, 2))", lambda: mod.meet((4, 0, 2), (4, 2, 2)), -1)
