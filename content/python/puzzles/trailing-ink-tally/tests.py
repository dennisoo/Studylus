def run(mod, case):
    case("ink_gap('', '.')", lambda: mod.ink_gap('', '.'), -1)
    case("ink_gap('a.b', '.')", lambda: mod.ink_gap('a.b', '.'), -1)
    case("ink_gap('.ab.c.z', '.')", lambda: mod.ink_gap('.ab.c.z', '.'), 1)
    case("ink_gap('a..b', '.')", lambda: mod.ink_gap('a..b', '.'), 0)
    case("ink_gap('a.bcd.ef', '.')", lambda: mod.ink_gap('a.bcd.ef', '.'), 3)
    case("ink_gap('x x  y', ' ')", lambda: mod.ink_gap('x x  y', ' '), 0)
    case("ink_gap('sAAa', 'a')", lambda: mod.ink_gap('sAAa', 'a'), -1)
    case("ink_gap('one', '.')", lambda: mod.ink_gap('one', '.'), -1)
