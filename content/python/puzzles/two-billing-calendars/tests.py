def run(mod, case):
    case("exclusive_streak_charge(6, 3, 2)", lambda: mod.exclusive_streak_charge(6, 3, 2), 8)
    case("exclusive_streak_charge(7, 3, 2)", lambda: mod.exclusive_streak_charge(7, 3, 2), 10)
    case("exclusive_streak_charge(0, 1, 2)", lambda: mod.exclusive_streak_charge(0, 1, 2), 0)
    case("exclusive_streak_charge(1, 1, 1)", lambda: mod.exclusive_streak_charge(1, 1, 1), 0)
    case("exclusive_streak_charge(12, 3, 2)", lambda: mod.exclusive_streak_charge(12, 3, 2), 17)
    case("exclusive_streak_charge(13, 3, 2)", lambda: mod.exclusive_streak_charge(13, 3, 2), 19)
    case("exclusive_streak_charge(25, 4, 3)", lambda: mod.exclusive_streak_charge(25, 4, 3), 43)
    case("exclusive_streak_charge(7, 1, 1)", lambda: mod.exclusive_streak_charge(7, 1, 1), 3)
