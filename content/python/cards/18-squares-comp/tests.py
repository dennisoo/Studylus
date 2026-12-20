def run(mod, case):
    case("squares_up_to(4)", lambda: mod.squares_up_to(4), [1, 4, 9, 16])
    case("squares_up_to(0)", lambda: mod.squares_up_to(0), [])
    case("squares_up_to(1)", lambda: mod.squares_up_to(1), [1])
