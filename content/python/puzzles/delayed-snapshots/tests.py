def run(mod, case):
    case("snap([5, 2, 1], 2)", lambda: mod.snap([5, 2, 1], 2), [5, 2, 5, 1])
    case("snap([], 4)", lambda: mod.snap([], 4), [])
    case("snap([4], 4)", lambda: mod.snap([4], 4), [4])
    case("snap([1], 4)", lambda: mod.snap([1], 4), [1])
    case("snap([2, 2], 2)", lambda: mod.snap([2, 2], 2), [2, 2, 2])
    case("snap([-1, 1, 1], 1)", lambda: mod.snap([-1, 1, 1], 1), [-1, 1, -1, 1, -1])
