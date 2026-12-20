def run(mod, case):
    case("cycle_start_and_period([])", lambda: mod.cycle_start_and_period([]), [0, 2])
    case("cycle_start_and_period([1, 0])", lambda: mod.cycle_start_and_period([1, 0]), [0, 2])
    case("cycle_start_and_period([1, 1, 1])", lambda: mod.cycle_start_and_period([1, 1, 1]), [0, 2])
    case("cycle_start_and_period([2, 0])", lambda: mod.cycle_start_and_period([2, 0]), [1, 2])
    case("cycle_start_and_period([1])", lambda: mod.cycle_start_and_period([1]), [0, 2])
    case("cycle_start_and_period([3, 0, 0])", lambda: mod.cycle_start_and_period([3, 0, 0]), [2, 2])
    case("cycle_start_and_period([3, 1, 7])", lambda: mod.cycle_start_and_period([3, 1, 7]), [3, 2])
