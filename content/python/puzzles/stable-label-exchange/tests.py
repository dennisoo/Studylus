def run(mod, case):
    case("mix([1, 1, 2], [1, 2])", lambda: mod.mix([1, 1, 2], [1, 2]), [2, 1, 1])
    case("mix([], [])", lambda: mod.mix([], []), [])
    case("mix([1], [1, 2])", lambda: mod.mix([1], [1, 2]), [1])
    case("mix([1], [1, 1])", lambda: mod.mix([1], [1, 1]), [1])
    case("mix([0, 1], [1, 0, 1, 0])", lambda: mod.mix([0, 1], [1, 0, 1, 0]), [0, 1])
    case("mix([1, 2, 3], [1,2,1,3])", lambda: mod.mix([1, 2, 3], [1,2,1,3]), [2, 3, 1])
    case("mix([-1, 0], [])", lambda: mod.mix([-1, 0], []), [-1, 0])
