def run(mod, case):
    case("assign_seats('a?b++', 2)", lambda: mod.assign_seats('a?b++', 2), ['a0'])
    case("assign_seats('ab?++-c?+', 2)", lambda: mod.assign_seats('ab?++-c?+', 2), ['a0', 'b1', 'c0'])
    case("assign_seats('a+', 1)", lambda: mod.assign_seats('a+', 1), [])
    case("assign_seats('', 2)", lambda: mod.assign_seats('', 2), [])
    case("assign_seats('ab?++', 1)", lambda: mod.assign_seats('ab?++', 1), ['a0'])
    case("assign_seats('a?+b?-+', 1)", lambda: mod.assign_seats('a?+b?-+', 1), ['a0', 'b0'])
    case("assign_seats('a?+', 0)", lambda: mod.assign_seats('a?+', 0), [])
