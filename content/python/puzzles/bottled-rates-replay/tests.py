def run(mod, case):
    case("active_rates([0, 4, 2, 1, 3, 7], [1, 3])", lambda: mod.active_rates([0, 4, 2, 1, 3, 7], [1, 3]), [7, 2])
    case("active_rates([], [0])", lambda: mod.active_rates([], [0]), [0])
    case("active_rates([1, 2, 6], [1, 2])", lambda: mod.active_rates([1, 2, 6], [1, 2]), [6, 0])
    case("active_rates([3, 3, 6], [3])", lambda: mod.active_rates([3, 3, 6], [3]), [0])
    case("active_rates([1, 9, 3], [8, 1, 0])", lambda: mod.active_rates([1, 9, 3], [8, 1, 0]), [3, 3, 0])
    case("active_rates([2, 3, 5], [])", lambda: mod.active_rates([2, 3, 5], []), [])
    case("active_rates([0, 5, 7, 0, 5, 2], [4])", lambda: mod.active_rates([0, 5, 7, 0, 5, 2], [4]), [2])
