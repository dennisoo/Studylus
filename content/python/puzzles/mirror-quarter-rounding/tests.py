def run(mod, case):
    case("rounding_band(4)", lambda: mod.rounding_band(4), [2, 5])
    case("rounding_band(-4)", lambda: mod.rounding_band(-4), [-5, -2])
    case("rounding_band(0)", lambda: mod.rounding_band(0), [-1, 1])
    case("rounding_band(3)", lambda: mod.rounding_band(3), [])
    case("rounding_band(-8)", lambda: mod.rounding_band(-8), [-9, -6])
    case("rounding_band(8)", lambda: mod.rounding_band(8), [6, 9])
    case("rounding_band(-1)", lambda: mod.rounding_band(-1), [])
