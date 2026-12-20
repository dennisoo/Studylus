def run(mod, case):
    case("sum_step(2, 6, 2)", lambda: mod.sum_step(2, 6, 2), 12)
    case("sum_step(1, 5, 2)", lambda: mod.sum_step(1, 5, 2), 9)
    case("sum_step(5, 3, 1)", lambda: mod.sum_step(5, 3, 1), 0)
    case("sum_step(4, 4, 3)", lambda: mod.sum_step(4, 4, 3), 4)
