def run(mod, case):
    case("beats([1, 2, 1, 2], [2, 1, 2, 1])", lambda: mod.beats([1, 2, 1, 2], [2, 1, 2, 1]), 2)
    case("beats([1, 1], [2, 2])", lambda: mod.beats([1, 1], [2, 2]), 0)
    case("beats([1, 1, 1, 1], [1, 1, 1, 1])", lambda: mod.beats([1, 1, 1, 1], [1, 1, 1, 1]), 2)
    case("beats([1, 2, 1], [1, 1])", lambda: mod.beats([1, 2, 1], [1, 1]), 0)
    case("beats([], [])", lambda: mod.beats([], []), 0)
    case("beats([0, 1, 1], [1, 1, 3])", lambda: mod.beats([0, 1, 1], [1, 1, 3]), 1)
