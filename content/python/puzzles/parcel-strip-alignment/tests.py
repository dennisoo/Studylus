def run(mod, case):
    case("align([0, 1, 3], [1, 2])", lambda: mod.align([0, 1, 3], [1, 2]), [2, 1])
    case("align([1, 0], [1, 2])", lambda: mod.align([1, 0], [1, 2]), [2, 1])
    case("align([0, 0], [0])", lambda: mod.align([0, 0], [0]), [2, 0])
    case("align([0, 1], [])", lambda: mod.align([0, 1], []), [1, 0])
    case("align([0, 1, 0], [1])", lambda: mod.align([0, 1, 0], [1]), [])
    case("align([], [])", lambda: mod.align([], []), [])
