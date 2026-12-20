def changed(mod):
    xs = [1, 2, 3]
    result = mod.apply_line(2, 1, xs)
    return result, xs


def run(mod, case):
    case("apply_line(2, 1, [0, 1, 2])", lambda: mod.apply_line(2, 1, [0, 1, 2]), [1, 3, 5])
    case("apply_line(-3, 4, [-1, 0, 2])", lambda: mod.apply_line(-3, 4, [-1, 0, 2]), [7, 4, -2])
    case("apply_line(0, 5, [1, 2, 3])", lambda: mod.apply_line(0, 5, [1, 2, 3]), [5, 5, 5])
    case("apply_line(0.5, -1, [2, 4, -2])", lambda: mod.apply_line(0.5, -1, [2, 4, -2]), [0.0, 1.0, -2.0])
    case("apply_line(1, 0, [])", lambda: mod.apply_line(1, 0, []), [])
    case("apply_line(3, 2, [5])", lambda: mod.apply_line(3, 2, [5]), [17])
    case("result, and xs afterwards", lambda: changed(mod), ([3, 5, 7], [1, 2, 3]))
