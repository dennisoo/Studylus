def run(mod, case):
    case("only_even([1, 2, 3, 4])", lambda: mod.only_even([1, 2, 3, 4]), [2, 4])
    case("only_even([1, 3])", lambda: mod.only_even([1, 3]), [])
    case("only_even([])", lambda: mod.only_even([]), [])
