def run(mod, case):
    case("slot([1, 0, 4, -4])", lambda: mod.slot([1, 0, 4, -4]), -4)
    case("slot([-1, 1])", lambda: mod.slot([-1, 1]), 1)
    case("slot([])", lambda: mod.slot([]), 0)
    case("slot([3, 0, 0])", lambda: mod.slot([3, 0, 0]), 0)
    case("slot([1, 0, 5])", lambda: mod.slot([1, 0, 5]), 5)
    case("slot([-2, 4, -2])", lambda: mod.slot([-2, 4, -2]), -2)
    case("slot([0, -4, 3])", lambda: mod.slot([0, -4, 3]), 3)
    case("slot([2, 8])", lambda: mod.slot([2, 8]), 2)
