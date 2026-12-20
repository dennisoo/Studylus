def run(mod, case):
    case("bounds_span([3, 9, 2])", lambda: mod.bounds_span([3, 9, 2]), (2, 9, 7))
    case("bounds_span([])", lambda: mod.bounds_span([]), (0, 0, 0))
    case("bounds_span([-5, -1])", lambda: mod.bounds_span([-5, -1]), (-5, -1, 4))
