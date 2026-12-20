def run(mod, case):
    case("shares([1, -2, 3])", lambda: mod.shares([1, -2, 3]), [0.25, 0.75])
    case("shares([5])", lambda: mod.shares([5]), [1.0])
    case("shares([])", lambda: mod.shares([]), [])
    case("shares([0, -1])", lambda: mod.shares([0, -1]), [])
    case("shares([2, 2, 4])", lambda: mod.shares([2, 2, 4]), [0.25, 0.25, 0.5])
