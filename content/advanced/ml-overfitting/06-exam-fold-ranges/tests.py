def run(mod, case):
    case("fold_ranges(10, 5)", lambda: mod.fold_ranges(10, 5), [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]])
    case("fold_ranges(10, 3)", lambda: mod.fold_ranges(10, 3), [[0, 1, 2, 3], [4, 5, 6], [7, 8, 9]])
    case("fold_ranges(7, 2)", lambda: mod.fold_ranges(7, 2), [[0, 1, 2, 3], [4, 5, 6]])
    case("fold_ranges(11, 4)", lambda: mod.fold_ranges(11, 4), [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10]])
    case("fold_ranges(4, 4)", lambda: mod.fold_ranges(4, 4), [[0], [1], [2], [3]])
    case("fold_ranges(5, 3)", lambda: mod.fold_ranges(5, 3), [[0, 1], [2, 3], [4]])
