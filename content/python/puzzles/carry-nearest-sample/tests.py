def run(mod, case):
    case("fill([2, None, 1])", lambda: mod.fill([2, None, 1]), [2, 2, 1])
    case("fill([])", lambda: mod.fill([]), [])
    case("fill([None])", lambda: mod.fill([None]), [None])
    case("fill([None, 0])", lambda: mod.fill([None, 0]), [0, 0])
    case("fill([-2, None])", lambda: mod.fill([-2, None]), [-2, -2])
    case("fill([3, None, None, 1])", lambda: mod.fill([3, None, None, 1]), [3, 3, 1, 1])
    case("fill([2, 2])", lambda: mod.fill([2, 2]), [2, 2])
    case("fill([0, None, -2])", lambda: mod.fill([0, None, -2]), [0, 0, -2])
