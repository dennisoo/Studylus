def run(mod, case):
    case("largest_differing_multiple(26, 6)", lambda: mod.largest_differing_multiple(26, 6), 24)
    case("largest_differing_multiple(25, 5)", lambda: mod.largest_differing_multiple(25, 5), 20)
    case("largest_differing_multiple(20, 10)", lambda: mod.largest_differing_multiple(20, 10), -1)
    case("largest_differing_multiple(0, 5)", lambda: mod.largest_differing_multiple(0, 5), -1)
    case("largest_differing_multiple(3, 5)", lambda: mod.largest_differing_multiple(3, 5), 0)
    case("largest_differing_multiple(13, 10)", lambda: mod.largest_differing_multiple(13, 10), 10)
    case("largest_differing_multiple(4, 2)", lambda: mod.largest_differing_multiple(4, 2), 2)
    case("largest_differing_multiple(10, 2)", lambda: mod.largest_differing_multiple(10, 2), 8)
