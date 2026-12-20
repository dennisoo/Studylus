def run(mod, case):
    case("final_valid_value([2, -5, 1], 1, 4)", lambda: mod.final_valid_value([2, -5, 1], 1, 4), 3)
    case("final_valid_value([3], 1, 4)", lambda: mod.final_valid_value([3], 1, 4), 4)
    case("final_valid_value([], 2, 5)", lambda: mod.final_valid_value([], 2, 5), 2)
    case("final_valid_value([-2, 1], 1, 5)", lambda: mod.final_valid_value([-2, 1], 1, 5), 1)
    case("final_valid_value([4, -1], 1, 4)", lambda: mod.final_valid_value([4, -1], 1, 4), 1)
    case("final_valid_value([0, -2], 2, 5)", lambda: mod.final_valid_value([0, -2], 2, 5), 0)
    case("final_valid_value([0], 0, 0)", lambda: mod.final_valid_value([0], 0, 0), 0)
