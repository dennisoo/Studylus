def with_lists(mod, xs, ys, rate, steps):
    """The result and both lists after the call, to see whether the input was changed."""
    given_xs, given_ys = list(xs), list(ys)
    return mod.fit_slope(given_xs, given_ys, rate, steps), given_xs, given_ys


def run(mod, case):
    case("fit_slope([1, 2, 3], [2, 4, 6], 0.05, 1)", lambda: mod.fit_slope([1, 2, 3], [2, 4, 6], 0.05, 1), 0.933)
    case("fit_slope([1, 2, 3], [2, 4, 6], 0.05, 100)", lambda: mod.fit_slope([1, 2, 3], [2, 4, 6], 0.05, 100), 2.0)
    case("fit_slope([1, 2, 3], [2, 4, 6], 0.05, 0)", lambda: mod.fit_slope([1, 2, 3], [2, 4, 6], 0.05, 0), 0.0)
    case("fit_slope([1, 2, 3], [2, 4, 6], 0, 50)", lambda: mod.fit_slope([1, 2, 3], [2, 4, 6], 0, 50), 0.0)
    case("fit_slope([1, 2, 3], [2, 3, 7], 0.05, 200)", lambda: mod.fit_slope([1, 2, 3], [2, 3, 7], 0.05, 200), 2.071)
    case("fit_slope([1, 2, 3], [2, 3, 7], 0.05, 3)", lambda: mod.fit_slope([1, 2, 3], [2, 3, 7], 0.05, 3), 1.757)
    case("fit_slope([1, 2, 3], [-2, -4, -6], 0.05, 1)", lambda: mod.fit_slope([1, 2, 3], [-2, -4, -6], 0.05, 1), -0.933)
    case("fit_slope([2], [3], 0.1, 1)", lambda: mod.fit_slope([2], [3], 0.1, 1), 1.2)
    case("fit_slope([-1, -2], [1, 2], 0.1, 1)", lambda: mod.fit_slope([-1, -2], [1, 2], 0.1, 1), -0.5)
    case("lists unchanged after fit_slope([3, 1, 2], [6, 2, 4], 0.05, 100)", lambda: with_lists(mod, [3, 1, 2], [6, 2, 4], 0.05, 100), (2.0, [3, 1, 2], [6, 2, 4]))
