def run(mod, case):
    case("slope_at(lambda x: x * x, 3, 0.001)", lambda: mod.slope_at(lambda x: x * x, 3, 0.001), 6.0)
    case("slope_at(lambda x: x * x, -2, 0.1)", lambda: mod.slope_at(lambda x: x * x, -2, 0.1), -4.0)
    case("slope_at(lambda x: x**3, 2, 0.1)", lambda: mod.slope_at(lambda x: x**3, 2, 0.1), 12.01)
    case("slope_at(lambda x: 5, 1, 0.5)", lambda: mod.slope_at(lambda x: 5, 1, 0.5), 0.0)
    case("slope_at(lambda x: 3 * x + 1, 10, 2)", lambda: mod.slope_at(lambda x: 3 * x + 1, 10, 2), 3.0)
    case("slope_at(lambda x: (x - 3) ** 2, 3, 0.5)", lambda: mod.slope_at(lambda x: (x - 3) ** 2, 3, 0.5), 0.0)
    case("slope_at(lambda x: -2 * x, 4, 0.25)", lambda: mod.slope_at(lambda x: -2 * x, 4, 0.25), -2.0)
