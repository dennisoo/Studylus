def run(mod, case):
    case("count_truthy([0, 1, '', 'a', None])", lambda: mod.count_truthy([0, 1, "", "a", None]), 2)
    case("count_truthy([])", lambda: mod.count_truthy([]), 0)
    case("count_truthy([False, [], {}, 0.0])", lambda: mod.count_truthy([False, [], {}, 0.0]), 0)
    case("count_truthy([True, [1], 'x'])", lambda: mod.count_truthy([True, [1], "x"]), 3)
