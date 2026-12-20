def run(mod, case):
    case("weekly_growth([1, 2, 3], [4, 6, 8])", lambda: mod.weekly_growth([1, 2, 3], [4, 6, 8]), 2.0)
    case("weekly_growth([0, 1, 2, 3], [5, 6, 9, 10])", lambda: mod.weekly_growth([0, 1, 2, 3], [5, 6, 9, 10]), 1.8)
    case("weekly_growth([1, 5], [20, 20])", lambda: mod.weekly_growth([1, 5], [20, 20]), 0.0)
    case("weekly_growth([2, 4, 6], [9, 8, 7])", lambda: mod.weekly_growth([2, 4, 6], [9, 8, 7]), -0.5)
