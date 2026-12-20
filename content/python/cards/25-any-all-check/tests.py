def run(mod, case):
    case("all_in_range([1, 5, 10], 1, 10)", lambda: mod.all_in_range([1, 5, 10], 1, 10), True)
    case("all_in_range([1, 11], 1, 10)", lambda: mod.all_in_range([1, 11], 1, 10), False)
    case("all_in_range([], 1, 10)", lambda: mod.all_in_range([], 1, 10), True)
