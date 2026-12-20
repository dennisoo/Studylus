def run(mod, case):
    case("fit_line([1, 2, 3], [5, 7, 9])", lambda: mod.fit_line([1, 2, 3], [5, 7, 9]), (2.0, 3.0))
    case("fit_line([10, 15, 20, 25], [20, 38, 36, 54])", lambda: mod.fit_line([10, 15, 20, 25], [20, 38, 36, 54]), (2.0, 2.0))
    case("fit_line([0, 4], [8, 0])", lambda: mod.fit_line([0, 4], [8, 0]), (-2.0, 8.0))
    case("fit_line([1, 2, 6], [4, 4, 4])", lambda: mod.fit_line([1, 2, 6], [4, 4, 4]), (0.0, 4.0))
    case("fit_line([100, 101, 103], [1, 2, 2])", lambda: mod.fit_line([100, 101, 103], [1, 2, 2]), (0.29, -27.29))
