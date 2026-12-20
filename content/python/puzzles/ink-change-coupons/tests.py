def run(mod, case):
    case("ink('a B-c D')", lambda: mod.ink('a B-c D'), 2)
    case("ink('a b C')", lambda: mod.ink('a b C'), 1)
    case("ink('A1b')", lambda: mod.ink('A1b'), 0)
    case("ink('aB cD')", lambda: mod.ink('aB cD'), 3)
    case("ink('Aéa')", lambda: mod.ink('Aéa'), 0)
    case("ink('')", lambda: mod.ink(''), 0)
    case("ink('a\\tb')", lambda: mod.ink('a\tb'), 0)
