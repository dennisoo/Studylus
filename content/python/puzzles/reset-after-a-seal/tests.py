def run(mod, case):
    case("rejected_reading_indices([4, 2, 0, 4])", lambda: mod.rejected_reading_indices([4, 2, 0, 4]), [1, 3])
    case("rejected_reading_indices([0, 3, 1])", lambda: mod.rejected_reading_indices([0, 3, 1]), [2])
    case("rejected_reading_indices([])", lambda: mod.rejected_reading_indices([]), [])
    case("rejected_reading_indices([5])", lambda: mod.rejected_reading_indices([5]), [])
    case("rejected_reading_indices([6, 4, 1])", lambda: mod.rejected_reading_indices([6, 4, 1]), [0])
    case("rejected_reading_indices([0, 0, 4])", lambda: mod.rejected_reading_indices([0, 0, 4]), [2])
