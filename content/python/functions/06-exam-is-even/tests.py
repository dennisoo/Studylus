def run(mod, case):
    case("is_even(4)", lambda: mod.is_even(4), True)
    case("is_even(7)", lambda: mod.is_even(7), False)
    case("is_even(0)", lambda: mod.is_even(0), True)
    case("is_even(-2)", lambda: mod.is_even(-2), True)
