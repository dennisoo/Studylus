def run(mod, case):
    case("accepted_lines([' a', '', 'b'], 2)", lambda: mod.accepted_lines([' a', '', 'b'], 2), ['b'])
    case("accepted_lines([' a', 'b', 'c'], 2)", lambda: mod.accepted_lines([' a', 'b', 'c'], 2), ['b'])
    case("accepted_lines([' a', 'b', 'c'], 1)", lambda: mod.accepted_lines([' a', 'b', 'c'], 1), ['a', 'b', 'c'])
    case("accepted_lines(['  ', 'x'], 2)", lambda: mod.accepted_lines(['  ', 'x'], 2), [])
    case("accepted_lines([' a', ' b'], 2)", lambda: mod.accepted_lines([' a', ' b'], 2), ['b'])
    case("accepted_lines([], 1)", lambda: mod.accepted_lines([], 1), [])
