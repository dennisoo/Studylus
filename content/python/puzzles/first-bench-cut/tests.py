def run(mod, case):
    case("first_matching_cut([2, 1, 3], 0)", lambda: mod.first_matching_cut([2, 1, 3], 0), 2)
    case("first_matching_cut([1], 0)", lambda: mod.first_matching_cut([1], 0), -1)
    case("first_matching_cut([-1, -3], 2)", lambda: mod.first_matching_cut([-1, -3], 2), 1)
    case("first_matching_cut([], 0)", lambda: mod.first_matching_cut([], 0), -1)
    case("first_matching_cut([2, 1, 3], 1)", lambda: mod.first_matching_cut([2, 1, 3], 1), -1)
    case("first_matching_cut([0, 0, 0], 0)", lambda: mod.first_matching_cut([0, 0, 0], 0), 1)
    case("first_matching_cut([3, -1, 1], 2)", lambda: mod.first_matching_cut([3, -1, 1], 2), 1)
