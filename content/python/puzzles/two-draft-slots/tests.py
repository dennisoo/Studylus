def run(mod, case):
    case("best_slot_pair([1, 2], [4, 2], 3)", lambda: mod.best_slot_pair([1, 2], [4, 2], 3), [0, 1])
    case("best_slot_pair([2], [2], 4)", lambda: mod.best_slot_pair([2], [2], 4), [])
    case("best_slot_pair([0], [9, 0], 1)", lambda: mod.best_slot_pair([0], [9, 0], 1), [0, 1])
    case("best_slot_pair([], [2], 2)", lambda: mod.best_slot_pair([], [2], 2), [])
    case("best_slot_pair([0, -2], [2, 4, 0], 2)", lambda: mod.best_slot_pair([0, -2], [2, 4, 0], 2), [0, 2])
    case("best_slot_pair([2, 5], [0], 5)", lambda: mod.best_slot_pair([2, 5], [0], 5), [1, 0])
    case("best_slot_pair([1], [1, 8], 2)", lambda: mod.best_slot_pair([1], [1, 8], 2), [])
    case("best_slot_pair([1], [0, 2, 1], 3)", lambda: mod.best_slot_pair([1], [0, 2, 1], 3), [0, 2])
