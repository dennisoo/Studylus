def run(mod, case):
    case("peak_active_labels([1, 2, 1], 2)", lambda: mod.peak_active_labels([1, 2, 1], 2), (2, 1))
    case("peak_active_labels([1, 2, 1], 1)", lambda: mod.peak_active_labels([1, 2, 1], 1), (1, 0))
    case("peak_active_labels([], 5)", lambda: mod.peak_active_labels([], 5), (0, -1))
    case("peak_active_labels([1, 2, 1, 2], 2)", lambda: mod.peak_active_labels([1, 2, 1, 2], 2), (2, 1))
    case("peak_active_labels([1, 1, 1], 1)", lambda: mod.peak_active_labels([1, 1, 1], 1), (1, 0))
    case("peak_active_labels([2, 1, 2], 0)", lambda: mod.peak_active_labels([2, 1, 2], 0), (1, 0))
    case("peak_active_labels([1], 0)", lambda: mod.peak_active_labels([1], 0), (1, 0))
