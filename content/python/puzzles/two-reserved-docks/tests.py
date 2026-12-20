def run(mod, case):
    case("earliest_berth_pair('e..e...', 2, 3)", lambda: mod.earliest_berth_pair('e..e...', 2, 3), [1, 4])
    case("earliest_berth_pair('e.....', 2, 3)", lambda: mod.earliest_berth_pair('e.....', 2, 3), [])
    case("earliest_berth_pair('..e...e.', 2, 1)", lambda: mod.earliest_berth_pair('..e...e.', 2, 1), [0, 5])
    case("earliest_berth_pair('', 1, 2)", lambda: mod.earliest_berth_pair('', 1, 2), [])
    case("earliest_berth_pair('e...e', 2, 3)", lambda: mod.earliest_berth_pair('e...e', 2, 3), [])
    case("earliest_berth_pair('e.e.', 1, 1)", lambda: mod.earliest_berth_pair('e.e.', 1, 1), [1, 3])
    case("earliest_berth_pair('.e..e.', 2, 1)", lambda: mod.earliest_berth_pair('.e..e.', 2, 1), [2, 5])
