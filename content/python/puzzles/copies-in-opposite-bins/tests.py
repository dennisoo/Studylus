def run(mod, case):
    case("first_shared_label_index([2, 1], [1, 0, 1])", lambda: mod.first_shared_label_index([2, 1], [1, 0, 1]), 1)
    case("first_shared_label_index([1], [0, 1])", lambda: mod.first_shared_label_index([1], [0, 1]), -1)
    case("first_shared_label_index([1], [1, 1, 0])", lambda: mod.first_shared_label_index([1], [1, 1, 0]), -1)
    case("first_shared_label_index([], [0])", lambda: mod.first_shared_label_index([], [0]), -1)
    case("first_shared_label_index([1, 2], [2, 1, 0, 2, 1])", lambda: mod.first_shared_label_index([1, 2], [2, 1, 0, 2, 1]), 0)
    case("first_shared_label_index([2], [2, 0, 2, 2])", lambda: mod.first_shared_label_index([2], [2, 0, 2, 2]), 0)
