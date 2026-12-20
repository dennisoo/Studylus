def run(mod, case):
    case("larger(3, 8)", lambda: mod.larger(3, 8), 8)
    case("larger(9, 2)", lambda: mod.larger(9, 2), 9)
    case("larger(4, 4)", lambda: mod.larger(4, 4), 4)
    case("larger(-5, -2)", lambda: mod.larger(-5, -2), -2)
