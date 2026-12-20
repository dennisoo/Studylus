def run(mod, case):
    case("item_positions([1, 1])", lambda: mod.item_positions([1, 1]), [1, 4])
    case("item_positions([2, 2, 1])", lambda: mod.item_positions([2, 2, 1]), [2, 0, 2])
    case("item_positions([])", lambda: mod.item_positions([]), [])
    case("item_positions([0, 1, 1])", lambda: mod.item_positions([0, 1, 1]), [0, 1, 4])
    case("item_positions([3])", lambda: mod.item_positions([3]), [3])
    case("item_positions([4, 3, 2])", lambda: mod.item_positions([4, 3, 2]), [4, 4, 4])
