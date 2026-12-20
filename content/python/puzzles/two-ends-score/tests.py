def run(mod, case):
    case("ends([2, 4, 1])", lambda: mod.ends([2, 4, 1]), 16)
    case("ends([])", lambda: mod.ends([]), 0)
    case("ends([-3])", lambda: mod.ends([-3]), -3)
    case("ends([1, 3])", lambda: mod.ends([1, 3]), 7)
    case("ends([2, 2, 2])", lambda: mod.ends([2, 2, 2]), 12)
    case("ends([2, -1, 3, 0])", lambda: mod.ends([2, -1, 3, 0]), 11)
