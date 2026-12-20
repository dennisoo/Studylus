def run(mod, case):
    case("first_above([2, 8, 12], 5)", lambda: mod.first_above([2, 8, 12], 5), 8)
    case("first_above([2, 5], 5)", lambda: mod.first_above([2, 5], 5), -1)
    case("first_above([], 0, fallback=99)", lambda: mod.first_above([], 0, fallback=99), 99)
