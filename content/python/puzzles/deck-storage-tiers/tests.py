def run(mod, case):
    case("min_storage_boxes(1, 2)", lambda: mod.min_storage_boxes(1, 2), 1)
    case("min_storage_boxes(4, 6)", lambda: mod.min_storage_boxes(4, 6), 3)
    case("min_storage_boxes(0, 5)", lambda: mod.min_storage_boxes(0, 5), 2)
    case("min_storage_boxes(0, 0)", lambda: mod.min_storage_boxes(0, 0), 0)
    case("min_storage_boxes(1, 1)", lambda: mod.min_storage_boxes(1, 1), 2)
    case("min_storage_boxes(7, 5)", lambda: mod.min_storage_boxes(7, 5), 4)
    case("min_storage_boxes(12, 3)", lambda: mod.min_storage_boxes(12, 3), 5)
    case("min_storage_boxes(2, 2)", lambda: mod.min_storage_boxes(2, 2), 2)
