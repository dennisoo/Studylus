def run(mod, case):
    case("remaining_slot_groups([1, 4], 5)", lambda: mod.remaining_slot_groups([1, 4], 5), 1)
    case("remaining_slot_groups([1, 2, 3], 2)", lambda: mod.remaining_slot_groups([1, 2, 3], 2), 0)
    case("remaining_slot_groups([], 8)", lambda: mod.remaining_slot_groups([], 8), 2)
    case("remaining_slot_groups([0, 4], 4)", lambda: mod.remaining_slot_groups([0, 4], 4), 1)
    case("remaining_slot_groups([1, 3], 4)", lambda: mod.remaining_slot_groups([1, 3], 4), 0)
    case("remaining_slot_groups([1, 2], 5)", lambda: mod.remaining_slot_groups([1, 2], 5), 0)
    case("remaining_slot_groups([4], 3)", lambda: mod.remaining_slot_groups([4], 3), 0)
