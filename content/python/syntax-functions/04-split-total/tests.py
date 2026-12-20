def run(mod, case):
    case("split_total([4, 6, 5])", lambda: mod.split_total([4, 6, 5]), (3, 15))
    case("split_total([])", lambda: mod.split_total([]), (0, 0))
    case("split_total([-2, 2])", lambda: mod.split_total([-2, 2]), (2, 0))
