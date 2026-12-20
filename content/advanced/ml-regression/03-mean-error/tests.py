def run(mod, case):
    case("mean_error([10, 20], [12, 16])", lambda: mod.mean_error([10, 20], [12, 16]), 3.0)
    case("mean_error([5, 5, 5], [5, 5, 5])", lambda: mod.mean_error([5, 5, 5], [5, 5, 5]), 0.0)
    case("mean_error([10, 10], [7, 13])", lambda: mod.mean_error([10, 10], [7, 13]), 3.0)
    case("mean_error([0, 0, 0], [1, 2, 6])", lambda: mod.mean_error([0, 0, 0], [1, 2, 6]), 3.0)
    case("mean_error([0], [-4])", lambda: mod.mean_error([0], [-4]), 4.0)
    case("mean_error([1, 2, 3, 4], [1, 2, 3, 0])", lambda: mod.mean_error([1, 2, 3, 4], [1, 2, 3, 0]), 1.0)
