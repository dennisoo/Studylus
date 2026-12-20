def run(mod, case):
    case("min_max([5, 1, 9])", lambda: mod.min_max([5, 1, 9]), (1, 9))
    case("min_max([])", lambda: mod.min_max([]), (0, 0))
    case("min_max([-8, -2])", lambda: mod.min_max([-8, -2]), (-8, -2))
