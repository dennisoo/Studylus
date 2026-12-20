def run(mod, case):
    case("ration([1, 1, 2], 2)", lambda: mod.ration([1, 1, 2], 2), 2)
    case("ration([-2, 1, 0, 2], 1)", lambda: mod.ration([-2, 1, 0, 2], 1), 3)
    case("ration([0, 0, 1], 0)", lambda: mod.ration([0, 0, 1], 0), -1)
    case("ration([-1, 1, 1], -1)", lambda: mod.ration([-1, 1, 1], -1), 1)
    case("ration([1, -1], -2)", lambda: mod.ration([1, -1], -2), -1)
    case("ration([], 0)", lambda: mod.ration([], 0), -1)
