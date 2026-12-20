def run(mod, case):
    case("dock([2, 4, 3, 1, 2])", lambda: mod.dock([2, 4, 3, 1, 2]), 4)
    case("dock([2, 2, 5])", lambda: mod.dock([2, 2, 5]), 2)
    case("dock([])", lambda: mod.dock([]), 0)
    case("dock([9])", lambda: mod.dock([9]), 1)
    case("dock([1, 2, 3])", lambda: mod.dock([1, 2, 3]), 2)
    case("dock([2, 1, 2, 1])", lambda: mod.dock([2, 1, 2, 1]), 4)
    case("dock([2, 2, 2])", lambda: mod.dock([2, 2, 2]), 1)
