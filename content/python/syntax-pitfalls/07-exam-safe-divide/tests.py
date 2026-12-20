def run(mod, case):
    case("safe_divide(9, 2)", lambda: mod.safe_divide(9, 2), 4.5)
    case("safe_divide(9, 0, fallback=-1)", lambda: mod.safe_divide(9, 0, fallback=-1), -1)
    case("safe_divide(9, 0)", lambda: mod.safe_divide(9, 0), 0.0)
