def run(mod, case):
    case("has_pair_sum([2, 7, 11], 9)", lambda: mod.has_pair_sum([2, 7, 11], 9), True)
    case("has_pair_sum([5], 10)", lambda: mod.has_pair_sum([5], 10), False)
    case("has_pair_sum([5, 5], 10)", lambda: mod.has_pair_sum([5, 5], 10), True)
    case("has_pair_sum([], 0)", lambda: mod.has_pair_sum([], 0), False)
