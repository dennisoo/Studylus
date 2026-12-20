def run(mod, case):
    case("ratio_summary(7, 2)", lambda: mod.ratio_summary(7, 2), "3 (rem 1)")
    case("ratio_summary(-7, 2)", lambda: mod.ratio_summary(-7, 2), "-4 (rem 1)")
    case("ratio_summary(5, 0)", lambda: mod.ratio_summary(5, 0), "undefined")
    case("ratio_summary(9, 3)", lambda: mod.ratio_summary(9, 3), "3 (rem 0)")
