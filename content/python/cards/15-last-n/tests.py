def run(mod, case):
    case("last_n([1, 2, 3, 4], 2)", lambda: mod.last_n([1, 2, 3, 4], 2), [3, 4])
    case("last_n([1, 2, 3], 0)", lambda: mod.last_n([1, 2, 3], 0), [])
    case("last_n([1, 2], 5)", lambda: mod.last_n([1, 2], 5), [1, 2])
