def run(mod, case):
    case("matching_gap_positions(7, 2, 3, 1)", lambda: mod.matching_gap_positions(7, 2, 3, 1), 4)
    case("matching_gap_positions(0, 2, 3, 0)", lambda: mod.matching_gap_positions(0, 2, 3, 0), 0)
    case("matching_gap_positions(7, 2, 3, 0)", lambda: mod.matching_gap_positions(7, 2, 3, 0), 3)
    case("matching_gap_positions(1, 1, 2, 0)", lambda: mod.matching_gap_positions(1, 1, 2, 0), 1)
    case("matching_gap_positions(8, 2, 3, 2)", lambda: mod.matching_gap_positions(8, 2, 3, 2), 0)
    case("matching_gap_positions(3, 1, 2, 2)", lambda: mod.matching_gap_positions(3, 1, 2, 2), 0)
    case("matching_gap_positions(9, 1, 2, 2)", lambda: mod.matching_gap_positions(9, 1, 2, 2), 2)
    case("matching_gap_positions(30, 4, 6, 2)", lambda: mod.matching_gap_positions(30, 4, 6, 2), 10)
