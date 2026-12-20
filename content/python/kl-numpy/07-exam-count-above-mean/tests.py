def run(mod, case):
    case("count_above_mean([2, 4, 6, 8])", lambda: mod.count_above_mean([2, 4, 6, 8]), 2)
    case("count_above_mean([5, 5, 5])", lambda: mod.count_above_mean([5, 5, 5]), 0)
    case("count_above_mean([])", lambda: mod.count_above_mean([]), 0)
    case("count_above_mean([1, 1, 10])", lambda: mod.count_above_mean([1, 1, 10]), 1)
