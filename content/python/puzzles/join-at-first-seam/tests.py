def run(mod, case):
    case("join([1, 2], [3, 4], 2)", lambda: mod.join([1, 2], [3, 4], 2), [1, 2, 3, 4])
    case("join([], [], 0)", lambda: mod.join([], [], 0), [])
    case("join([0, 0], [], 0)", lambda: mod.join([0, 0], [], 0), [0])
    case("join([], [0, 1, 0], 0)", lambda: mod.join([], [0, 1, 0], 0), [])
    case("join([4], [3], 8)", lambda: mod.join([4], [3], 8), [4, 3])
    case("join([], [0, 2, 0, 1], 0)", lambda: mod.join([], [0, 2, 0, 1], 0), [1])
