def run(mod, case):
    case("bins([3, 2, 1, 0], 1, 2)", lambda: mod.bins([3, 2, 1, 0], 1, 2), [1, 0, 2, 3])
    case("bins([2, 0, -1, 1], 1, 2)", lambda: mod.bins([2, 0, -1, 1], 1, 2), [0, 2, -1, 1])
    case("bins([4, 3, 2, 1], 1, 3)", lambda: mod.bins([4, 3, 2, 1], 1, 3), [1, 3, 2, 4])
    case("bins([-1, -2], 0, 0)", lambda: mod.bins([-1, -2], 0, 0), [-1, -2])
    case("bins([1, 0, 2], 1, 1)", lambda: mod.bins([1, 0, 2], 1, 1), [1, 0, 2])
    case("bins([], 0, 1)", lambda: mod.bins([], 0, 1), [])
