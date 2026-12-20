def run(mod, case):
    case("line_through((1, 3), (3, 7))", lambda: mod.line_through((1, 3), (3, 7)), (2.0, 1.0))
    case("line_through((3, 7), (1, 3))", lambda: mod.line_through((3, 7), (1, 3)), (2.0, 1.0))
    case("line_through((0, 4), (2, 0))", lambda: mod.line_through((0, 4), (2, 0)), (-2.0, 4.0))
    case("line_through((-2, -1), (2, 1))", lambda: mod.line_through((-2, -1), (2, 1)), (0.5, 0.0))
    case("line_through((1, 5), (4, 5))", lambda: mod.line_through((1, 5), (4, 5)), (0.0, 5.0))
    case("line_through((-3, 2), (-1, -4))", lambda: mod.line_through((-3, 2), (-1, -4)), (-3.0, -7.0))
