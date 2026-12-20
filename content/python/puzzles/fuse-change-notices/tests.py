def run(mod, case):
    case("notices('2-210')", lambda: mod.notices('2-210'), '210')
    case("notices('1211')", lambda: mod.notices('1211'), '1')
    case("notices('')", lambda: mod.notices(''), '')
    case("notices('---')", lambda: mod.notices('---'), '')
    case("notices('2-1-2')", lambda: mod.notices('2-1-2'), '')
    case("notices('11222-2')", lambda: mod.notices('11222-2'), '12')
    case("notices('22022')", lambda: mod.notices('22022'), '202')
