def run(mod, case):
    case("sum_to(4)", lambda: mod.sum_to(4), 10)
    case("sum_to(0)", lambda: mod.sum_to(0), 0)
    case("sum_to(1)", lambda: mod.sum_to(1), 1)
    case("sum_to(6)", lambda: mod.sum_to(6), 21)
