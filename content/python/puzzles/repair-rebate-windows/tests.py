def run(mod, case):
    case("count_rebate_windows([6])", lambda: mod.count_rebate_windows([6]), 1)
    case("count_rebate_windows([6, 6])", lambda: mod.count_rebate_windows([6, 6]), 2)
    case("count_rebate_windows([2, 3, 5])", lambda: mod.count_rebate_windows([2, 3, 5]), 6)
    case("count_rebate_windows([])", lambda: mod.count_rebate_windows([]), 0)
    case("count_rebate_windows([0, 0])", lambda: mod.count_rebate_windows([0, 0]), 3)
    case("count_rebate_windows([9, 0, 9])", lambda: mod.count_rebate_windows([9, 0, 9]), 5)
    case("count_rebate_windows([3, 3, 3])", lambda: mod.count_rebate_windows([3, 3, 3]), 5)
    case("count_rebate_windows([6, 0, 5])", lambda: mod.count_rebate_windows([6, 0, 5]), 6)
