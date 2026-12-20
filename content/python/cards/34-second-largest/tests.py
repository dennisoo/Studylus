def run(mod, case):
    case("second_largest([5, 9, 9, 2])", lambda: mod.second_largest([5, 9, 9, 2]), 5)
    case("second_largest([4, 4])", lambda: mod.second_largest([4, 4]), 0)
    case("second_largest([1], fallback=-1)", lambda: mod.second_largest([1], fallback=-1), -1)
