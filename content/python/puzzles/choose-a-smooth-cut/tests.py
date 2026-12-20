def run(mod, case):
    case("cuts([0, 0, 0, 1, 0, 2])", lambda: mod.cuts([0, 0, 0, 1, 0, 2]), 3)
    case("cuts([1, 1])", lambda: mod.cuts([1, 1]), 1)
    case("cuts([])", lambda: mod.cuts([]), 0)
    case("cuts([-5])", lambda: mod.cuts([-5]), 1)
    case("cuts([1, 1, 1])", lambda: mod.cuts([1, 1, 1]), 2)
    case("cuts([0, 0, 1, 0])", lambda: mod.cuts([0, 0, 1, 0]), 2)
    case("cuts([1, 1, 1, 1, 1])", lambda: mod.cuts([1, 1, 1, 1, 1]), 3)
    case("cuts([1, 2, 1, 2])", lambda: mod.cuts([1, 2, 1, 2]), 1)
