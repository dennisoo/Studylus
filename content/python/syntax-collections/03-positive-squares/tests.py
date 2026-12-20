def run(mod, case):
    case("positive_squares([-2, 0, 3, 4])", lambda: mod.positive_squares([-2, 0, 3, 4]), [9, 16])
    case("positive_squares([])", lambda: mod.positive_squares([]), [])
    case("positive_squares([-5, -1])", lambda: mod.positive_squares([-5, -1]), [])
