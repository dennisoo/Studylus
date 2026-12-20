def run(mod, case):
    case("stamps([[1, 2], [3, 4]])", lambda: mod.stamps([[1, 2], [3, 4]]), 29)
    case("stamps([[2]])", lambda: mod.stamps([[2]]), 8)
    case("stamps([])", lambda: mod.stamps([]), 0)
    case("stamps([[], []])", lambda: mod.stamps([[], []]), 0)
    case("stamps([[1, -2]])", lambda: mod.stamps([[1, -2]]), -2)
    case("stamps([[3], [2]])", lambda: mod.stamps([[3], [2]]), 14)
    case("stamps([[1, 1], [1, 1]])", lambda: mod.stamps([[1, 1], [1, 1]]), 10)
    case("stamps([[1,2],[9,9],[3,4]])", lambda: mod.stamps([[1,2],[9,9],[3,4]]), 29)
