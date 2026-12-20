def run(mod, case):
    case("merged_shelf_labels([1, 2], [2])", lambda: mod.merged_shelf_labels([1, 2], [2]), [1, 2, 2])
    case("merged_shelf_labels([0], [0])", lambda: mod.merged_shelf_labels([0], [0]), [0, 0])
    case("merged_shelf_labels([], [2])", lambda: mod.merged_shelf_labels([], [2]), [2])
    case("merged_shelf_labels([1, 2, 3], [2, 4])", lambda: mod.merged_shelf_labels([1, 2, 3], [2, 4]), [1, 2, 2, 3, 4])
    case("merged_shelf_labels([0, 1, 1], [1])", lambda: mod.merged_shelf_labels([0, 1, 1], [1]), [0, 1, 1, 1])
    case("merged_shelf_labels([1, 2], [])", lambda: mod.merged_shelf_labels([1, 2], []), [1, 2])
