def outcome(call):
    try:
        return call()
    except Exception as error:
        return type(error).__name__


def run(mod, case):
    case("crossing(2, -4)", lambda: mod.crossing(2, -4), 2.0)
    case("crossing(-0.5, 3)", lambda: mod.crossing(-0.5, 3), 6.0)
    case("crossing(4, 2)", lambda: mod.crossing(4, 2), -0.5)
    case("crossing(-2, -6)", lambda: mod.crossing(-2, -6), -3.0)
    case("crossing(5, 0)", lambda: mod.crossing(5, 0), 0.0)
    case("crossing(0, 3)", lambda: outcome(lambda: mod.crossing(0, 3)), "ValueError")
    case("crossing(0, 0)", lambda: outcome(lambda: mod.crossing(0, 0)), "ValueError")
