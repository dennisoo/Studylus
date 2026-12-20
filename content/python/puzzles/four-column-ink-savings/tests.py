def run(mod, case):
    case("min_total_digits([1, 1])", lambda: mod.min_total_digits([1, 1]), 2)
    case("min_total_digits([1])", lambda: mod.min_total_digits([1]), -1)
    case("min_total_digits([12, 13])", lambda: mod.min_total_digits([12, 13]), 4)
    case("min_total_digits([])", lambda: mod.min_total_digits([]), -1)
    case("min_total_digits([0, 1])", lambda: mod.min_total_digits([0, 1]), -1)
    case("min_total_digits([1, 1, 1])", lambda: mod.min_total_digits([1, 1, 1]), 3)
    case("min_total_digits([2, 23])", lambda: mod.min_total_digits([2, 23]), 3)
