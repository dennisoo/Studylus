def run(mod, case):
    case("rotate_right([1, 2, 3, 4], 1)", lambda: mod.rotate_right([1, 2, 3, 4], 1), [4, 1, 2, 3])
    case("rotate_right([], 3)", lambda: mod.rotate_right([], 3), [])
    case("rotate_right([1, 2, 3], 4)", lambda: mod.rotate_right([1, 2, 3], 4), [3, 1, 2])
    case("rotate_right([1, 2], 2)", lambda: mod.rotate_right([1, 2], 2), [1, 2])
