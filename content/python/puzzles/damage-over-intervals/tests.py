def run(mod, case):
    case("count_valid_splits(5, 2, 0)", lambda: mod.count_valid_splits(5, 2, 0), 2)
    case("count_valid_splits(5, 2, 2)", lambda: mod.count_valid_splits(5, 2, 2), 5)
    case("count_valid_splits(0, 0, 0)", lambda: mod.count_valid_splits(0, 0, 0), 1)
    case("count_valid_splits(1, 0, 0)", lambda: mod.count_valid_splits(1, 0, 0), 2)
    case("count_valid_splits(9, 3, 0)", lambda: mod.count_valid_splits(9, 3, 0), 0)
    case("count_valid_splits(18, 6, 2)", lambda: mod.count_valid_splits(18, 6, 2), 4)
    case("count_valid_splits(20, 8, 2)", lambda: mod.count_valid_splits(20, 8, 2), 2)
    case("count_valid_splits(11, 4, 1)", lambda: mod.count_valid_splits(11, 4, 1), 3)
