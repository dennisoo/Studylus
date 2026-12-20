def run(mod, case):
    case("min_left_removals([1, -3, 1, 2])", lambda: mod.min_left_removals([1, -3, 1, 2]), 2)
    case("min_left_removals([-1, 1, -2, 2])", lambda: mod.min_left_removals([-1, 1, -2, 2]), 1)
    case("min_left_removals([1, -1])", lambda: mod.min_left_removals([1, -1]), 2)
    case("min_left_removals([1, -2, 1])", lambda: mod.min_left_removals([1, -2, 1]), 0)
    case("min_left_removals([3, -4, -1, 3])", lambda: mod.min_left_removals([3, -4, -1, 3]), 3)
    case("min_left_removals([])", lambda: mod.min_left_removals([]), 0)
    case("min_left_removals([0, -1, 1, -1, 0])", lambda: mod.min_left_removals([0, -1, 1, -1, 0]), 0)
