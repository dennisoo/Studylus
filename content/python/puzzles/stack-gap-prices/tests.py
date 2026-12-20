def run(mod, case):
    case("valid_exchange_count(8, 2)", lambda: mod.valid_exchange_count(8, 2), 3)
    case("valid_exchange_count(11, 2)", lambda: mod.valid_exchange_count(11, 2), 2)
    case("valid_exchange_count(1, 8)", lambda: mod.valid_exchange_count(1, 8), 0)
    case("valid_exchange_count(2, 8)", lambda: mod.valid_exchange_count(2, 8), 1)
    case("valid_exchange_count(9, 0)", lambda: mod.valid_exchange_count(9, 0), 2)
    case("valid_exchange_count(1, 1)", lambda: mod.valid_exchange_count(1, 1), 0)
    case("valid_exchange_count(8, 9)", lambda: mod.valid_exchange_count(8, 9), 0)
