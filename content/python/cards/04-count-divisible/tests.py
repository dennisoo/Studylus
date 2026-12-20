def run(mod, case):
    case("count_divisible([3, 5, 6, 9], 3)", lambda: mod.count_divisible([3, 5, 6, 9], 3), 3)
    case("count_divisible([], 2)", lambda: mod.count_divisible([], 2), 0)
    case("count_divisible([1, 5, 7], 2)", lambda: mod.count_divisible([1, 5, 7], 2), 0)
