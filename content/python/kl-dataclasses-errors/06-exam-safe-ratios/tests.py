def run(mod, case):
    case("safe_ratios([(1, 2), (5, 0), (3, 4)])", lambda: mod.safe_ratios([(1, 2), (5, 0), (3, 4)]), [0.5, None, 0.75])
    case("safe_ratios([])", lambda: mod.safe_ratios([]), [])
    case("safe_ratios([(0, 4), (-3, 2), (0, 0)])", lambda: mod.safe_ratios([(0, 4), (-3, 2), (0, 0)]), [0.0, -1.5, None])
