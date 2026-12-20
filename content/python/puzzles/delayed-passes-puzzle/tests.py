def run(mod, case):
    case("min_starting_charge([-3, -4], [8, 8, 8])", lambda: mod.min_starting_charge([-3, -4], [8, 8, 8]), 3)
    case("min_starting_charge([-3, -4], [2, 2, 2])", lambda: mod.min_starting_charge([-3, -4], [2, 2, 2]), -1)
    case("min_starting_charge([], [3])", lambda: mod.min_starting_charge([], [3]), 0)
    case("min_starting_charge([-6, -2], [5, 0, 0])", lambda: mod.min_starting_charge([-6, -2], [5, 0, 0]), -1)
    case("min_starting_charge([-6, 0, -2], [6, 2, 2, 2])", lambda: mod.min_starting_charge([-6, 0, -2], [6, 2, 2, 2]), 2)
    case("min_starting_charge([6, -2, -2], [0, 2, 2, 0])", lambda: mod.min_starting_charge([6, -2, -2], [0, 2, 2, 0]), 0)
    case("min_starting_charge([0], [0, 0])", lambda: mod.min_starting_charge([0], [0, 0]), 0)
