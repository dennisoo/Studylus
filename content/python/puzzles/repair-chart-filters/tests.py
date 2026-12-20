def run(mod, case):
    case("first_low_chart_index([4, 2, 3, 1])", lambda: mod.first_low_chart_index([4, 2, 3, 1]), 1)
    case("first_low_chart_index([1, 2, 3])", lambda: mod.first_low_chart_index([1, 2, 3]), 0)
    case("first_low_chart_index([0, 1])", lambda: mod.first_low_chart_index([0, 1]), -1)
    case("first_low_chart_index([])", lambda: mod.first_low_chart_index([]), -1)
    case("first_low_chart_index([1, 1, 1])", lambda: mod.first_low_chart_index([1, 1, 1]), -1)
    case("first_low_chart_index([2, 1, 2])", lambda: mod.first_low_chart_index([2, 1, 2]), 1)
    case("first_low_chart_index([4, 4, 0, 9])", lambda: mod.first_low_chart_index([4, 4, 0, 9]), 2)
    case("first_low_chart_index([1, 0])", lambda: mod.first_low_chart_index([1, 0]), -1)
