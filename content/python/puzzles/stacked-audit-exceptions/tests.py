def run(mod, case):
    case("min_pauses('[[y]]', 2)", lambda: mod.min_pauses('[[y]]', 2), 2)
    case("min_pauses('[x]x]', 1)", lambda: mod.min_pauses('[x]x]', 1), 1)
    case("min_pauses('[y]', 1)", lambda: mod.min_pauses('[y]', 1), -1)
    case("min_pauses('[x]i[x]', 2)", lambda: mod.min_pauses('[x]i[x]', 2), 2)
    case("min_pauses('[x', 1)", lambda: mod.min_pauses('[x', 1), -1)
    case("min_pauses('i', 0)", lambda: mod.min_pauses('i', 0), 0)
    case("min_pauses('', 0)", lambda: mod.min_pauses('', 0), 0)
    case("min_pauses('[]', 8)", lambda: mod.min_pauses('[]', 8), 0)
