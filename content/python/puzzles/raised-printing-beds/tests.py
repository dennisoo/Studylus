def run(mod, case):
    case("count_printing_grids([3, 3, 0])", lambda: mod.count_printing_grids([3, 3, 0]), 2)
    case("count_printing_grids([1, 1, 1])", lambda: mod.count_printing_grids([1, 1, 1]), 0)
    case("count_printing_grids([5, 4])", lambda: mod.count_printing_grids([5, 4]), 1)
    case("count_printing_grids([4, 2, 0])", lambda: mod.count_printing_grids([4, 2, 0]), 1)
    case("count_printing_grids([5, 5, -2])", lambda: mod.count_printing_grids([5, 5, -2]), 2)
    case("count_printing_grids([5, 5, 0, 0])", lambda: mod.count_printing_grids([5, 5, 0, 0]), 6)
    case("count_printing_grids([5, 1, 1])", lambda: mod.count_printing_grids([5, 1, 1]), 0)
    case("count_printing_grids([3, 4, 1])", lambda: mod.count_printing_grids([3, 4, 1]), 2)
