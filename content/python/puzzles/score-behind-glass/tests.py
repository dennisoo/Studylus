def run(mod, case):
    case("matching_tens_count([0, 7, 12])", lambda: mod.matching_tens_count([0, 7, 12]), 2)
    case("matching_tens_count([21, 111])", lambda: mod.matching_tens_count([21, 111]), 0)
    case("matching_tens_count([-212, 102, 100])", lambda: mod.matching_tens_count([-212, 102, 100]), 0)
    case("matching_tens_count([])", lambda: mod.matching_tens_count([]), 0)
    case("matching_tens_count([1])", lambda: mod.matching_tens_count([1]), 0)
    case("matching_tens_count([12, 12])", lambda: mod.matching_tens_count([12, 12]), 2)
    case("matching_tens_count([-12, 0])", lambda: mod.matching_tens_count([-12, 0]), 2)
    case("matching_tens_count([922, 329])", lambda: mod.matching_tens_count([922, 329]), 1)
