def run(mod, case):
    case("min_shelf_fill_cost([0, -1, 10])", lambda: mod.min_shelf_fill_cost([0, -1, 10]), 10)
    case("min_shelf_fill_cost([0, -1, 0, 10, -1, 10])", lambda: mod.min_shelf_fill_cost([0, -1, 0, 10, -1, 10]), 2)
    case("min_shelf_fill_cost([])", lambda: mod.min_shelf_fill_cost([]), 0)
    case("min_shelf_fill_cost([-1, -1])", lambda: mod.min_shelf_fill_cost([-1, -1]), 0)
    case("min_shelf_fill_cost([0, -1, 0, 9, -1, 9])", lambda: mod.min_shelf_fill_cost([0, -1, 0, 9, -1, 9]), 4)
    case("min_shelf_fill_cost([1, 9])", lambda: mod.min_shelf_fill_cost([1, 9]), 0)
    case("min_shelf_fill_cost([7, -1])", lambda: mod.min_shelf_fill_cost([7, -1]), 3)
