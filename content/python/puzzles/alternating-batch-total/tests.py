def run(mod, case):
    case("row_sum(2)", lambda: mod.row_sum(2), 3)
    case("row_sum(8)", lambda: mod.row_sum(8), 17)
    case("row_sum(0)", lambda: mod.row_sum(0), 0)
    case("row_sum(1)", lambda: mod.row_sum(1), 1)
    case("row_sum(3)", lambda: mod.row_sum(3), 4)
    case("row_sum(4)", lambda: mod.row_sum(4), 5)
    case("row_sum(12)", lambda: mod.row_sum(12), 23)
    case("row_sum(1000000)", lambda: mod.row_sum(1000000), 472108945)
