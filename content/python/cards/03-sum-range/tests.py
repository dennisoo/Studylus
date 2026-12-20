def run(mod, case):
    case("sum_between(3, 6)", lambda: mod.sum_between(3, 6), 18)
    case("sum_between(5, 2)", lambda: mod.sum_between(5, 2), 0)
    case("sum_between(4, 4)", lambda: mod.sum_between(4, 4), 4)
