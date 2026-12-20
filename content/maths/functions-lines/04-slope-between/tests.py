def outcome(call):
    try:
        return call()
    except Exception as error:
        return type(error).__name__


def run(mod, case):
    case("slope_between((1, 3), (3, 7))", lambda: mod.slope_between((1, 3), (3, 7)), 2.0)
    case("slope_between((3, 7), (1, 3))", lambda: mod.slope_between((3, 7), (1, 3)), 2.0)
    case("slope_between((0, 4), (2, 0))", lambda: mod.slope_between((0, 4), (2, 0)), -2.0)
    case("slope_between((-2, -1), (2, 1))", lambda: mod.slope_between((-2, -1), (2, 1)), 0.5)
    case("slope_between((0, 5), (4, 5))", lambda: mod.slope_between((0, 5), (4, 5)), 0.0)
    case("slope_between((-3, 2), (-1, -4))", lambda: mod.slope_between((-3, 2), (-1, -4)), -3.0)
    case("slope_between((2, 1), (2, 6))", lambda: outcome(lambda: mod.slope_between((2, 1), (2, 6))), "ValueError")
    case("slope_between((2, 1), (2, 1))", lambda: outcome(lambda: mod.slope_between((2, 1), (2, 1))), "ValueError")
