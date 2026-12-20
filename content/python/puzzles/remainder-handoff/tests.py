def run(mod, case):
    case("pack(9, 5, 3)", lambda: mod.pack(9, 5, 3), (0, 3, 0))
    case("pack(12, 4, 4)", lambda: mod.pack(12, 4, 4), (3, 0, 0))
    case("pack(0, 3, 7)", lambda: mod.pack(0, 3, 7), (0, 0, 0))
    case("pack(3, 4, 2)", lambda: mod.pack(3, 4, 2), (0, 1, 1))
    case("pack(14, 6, 5)", lambda: mod.pack(14, 6, 5), (2, 0, 2))
    case("pack(21, 8, 7)", lambda: mod.pack(21, 8, 7), (2, 0, 5))
    case("pack(10, 4, 5)", lambda: mod.pack(10, 4, 5), (1, 1, 1))
