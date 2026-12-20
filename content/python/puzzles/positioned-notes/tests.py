def run(mod, case):
    case("pin([4], [(0, 2)])", lambda: mod.pin([4], [(0, 2)]), [2, 4])
    case("pin([], [])", lambda: mod.pin([], []), [])
    case("pin([3, 5], [])", lambda: mod.pin([3, 5], []), [3, 5])
    case("pin([], [(0, 4), (0, 7)])", lambda: mod.pin([], [(0, 4), (0, 7)]), [4, 7])
    case("pin([3], [(0, 1)])", lambda: mod.pin([3], [(0, 1)]), [1, 3])
    case("pin([4], [(0, 8),(1, 9)])", lambda: mod.pin([4], [(0, 8),(1, 9)]), [8, 4, 9])
    case("pin([3], [(1, 3)])", lambda: mod.pin([3], [(1, 3)]), [3, 3])
    case("pin([5, 6], [(1, 8), (0, 7), (1, 9)])", lambda: mod.pin([5, 6], [(1, 8), (0, 7), (1, 9)]), [7, 5, 8, 9, 6])
