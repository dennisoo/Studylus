def run(mod, case):
    case("count_discount_days(10, 2, 3)", lambda: mod.count_discount_days(10, 2, 3), 1)
    case("count_discount_days(5, 1, 1)", lambda: mod.count_discount_days(5, 1, 1), 2)
    case("count_discount_days(0, 2, 3)", lambda: mod.count_discount_days(0, 2, 3), 0)
    case("count_discount_days(1, 1, 2)", lambda: mod.count_discount_days(1, 1, 2), 1)
    case("count_discount_days(13, 3, 2)", lambda: mod.count_discount_days(13, 3, 2), 3)
    case("count_discount_days(11, 2, 2)", lambda: mod.count_discount_days(11, 2, 2), 5)
    case("count_discount_days(18, 4, 7)", lambda: mod.count_discount_days(18, 4, 7), 3)
