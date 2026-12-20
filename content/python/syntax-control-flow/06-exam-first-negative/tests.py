def run(mod, case):
    case("first_negative_index([3, -2, -5])", lambda: mod.first_negative_index([3, -2, -5]), 1)
    case("first_negative_index([0, 4])", lambda: mod.first_negative_index([0, 4]), -1)
    case("first_negative_index([])", lambda: mod.first_negative_index([]), -1)
    case("first_negative_index([-7, 2])", lambda: mod.first_negative_index([-7, 2]), 0)
