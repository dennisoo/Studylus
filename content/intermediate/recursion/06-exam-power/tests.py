def run(mod, case):
    case("power(2, 5)", lambda: mod.power(2, 5), 32)
    case("power(3, 0)", lambda: mod.power(3, 0), 1)
    case("power(5, 1)", lambda: mod.power(5, 1), 5)
    case("power(3, 3)", lambda: mod.power(3, 3), 27)
