def run(mod, case):
    case("total_badge_charge([4, 5, 8])", lambda: mod.total_badge_charge([4, 5, 8]), 6)
    case("total_badge_charge([1, 4, 2])", lambda: mod.total_badge_charge([1, 4, 2]), 5)
    case("total_badge_charge([0, 2])", lambda: mod.total_badge_charge([0, 2]), 0)
    case("total_badge_charge([])", lambda: mod.total_badge_charge([]), 0)
    case("total_badge_charge([8])", lambda: mod.total_badge_charge([8]), 4)
    case("total_badge_charge([8, 7, 8])", lambda: mod.total_badge_charge([8, 7, 8]), 4)
    case("total_badge_charge([3, 0, 3])", lambda: mod.total_badge_charge([3, 0, 3]), 2)
