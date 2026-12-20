def run(mod, case):
    case("alternating_multiple_sum(2, 3, 7, 24)", lambda: mod.alternating_multiple_sum(2, 3, 7, 24), 18)
    case("alternating_multiple_sum(2, 3, 1, 12)", lambda: mod.alternating_multiple_sum(2, 3, 1, 12), -6)
    case("alternating_multiple_sum(2, 3, 7, 11)", lambda: mod.alternating_multiple_sum(2, 3, 7, 11), 0)
    case("alternating_multiple_sum(1, 1, 2, 2)", lambda: mod.alternating_multiple_sum(1, 1, 2, 2), 2)
    case("alternating_multiple_sum(4, 6, 1, 11)", lambda: mod.alternating_multiple_sum(4, 6, 1, 11), 0)
    case("alternating_multiple_sum(4, 6, 12, 24)", lambda: mod.alternating_multiple_sum(4, 6, 12, 24), -12)
    case("alternating_multiple_sum(2, 4, 8, 16)", lambda: mod.alternating_multiple_sum(2, 4, 8, 16), 12)
