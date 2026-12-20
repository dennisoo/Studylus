def run(mod, case):
    case("count_hanging_tabs('TT/.')", lambda: mod.count_hanging_tabs('TT/.'), 1)
    case("count_hanging_tabs('T/')", lambda: mod.count_hanging_tabs('T/'), 0)
    case("count_hanging_tabs('T/T/.')", lambda: mod.count_hanging_tabs('T/T/.'), 1)
    case("count_hanging_tabs('')", lambda: mod.count_hanging_tabs(''), 0)
    case("count_hanging_tabs('T')", lambda: mod.count_hanging_tabs('T'), 0)
    case("count_hanging_tabs('/T./..')", lambda: mod.count_hanging_tabs('/T./..'), 1)
    case("count_hanging_tabs('T//.')", lambda: mod.count_hanging_tabs('T//.'), 0)
