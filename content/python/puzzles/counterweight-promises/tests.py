def run(mod, case):
    case("counterweight_indices([1, 2, 2])", lambda: mod.counterweight_indices([1, 2, 2]), [2, 0])
    case("counterweight_indices([0, 5, 0])", lambda: mod.counterweight_indices([0, 5, 0]), [-1, -1])
    case("counterweight_indices([2, 1, 2])", lambda: mod.counterweight_indices([2, 1, 2]), [2, 0])
    case("counterweight_indices([])", lambda: mod.counterweight_indices([]), [])
    case("counterweight_indices([0, 0])", lambda: mod.counterweight_indices([0, 0]), [-1])
    case("counterweight_indices([2, 1, 3])", lambda: mod.counterweight_indices([2, 1, 3]), [2, 0])
    case("counterweight_indices([1, 1, 3, 4])", lambda: mod.counterweight_indices([1, 1, 3, 4]), [2, 0, -1])
