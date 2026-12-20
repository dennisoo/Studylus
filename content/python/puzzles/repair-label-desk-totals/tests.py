def run(mod, case):
    case("printed_pages('ppp!')", lambda: mod.printed_pages('ppp!'), 3)
    case("printed_pages('pp!p+')", lambda: mod.printed_pages('pp!p+'), 1)
    case("printed_pages('pp')", lambda: mod.printed_pages('pp'), 0)
    case("printed_pages('')", lambda: mod.printed_pages(''), 0)
    case("printed_pages('p!+')", lambda: mod.printed_pages('p!+'), 0)
    case("printed_pages('pppp!')", lambda: mod.printed_pages('pppp!'), 3)
    case("printed_pages('p+p+')", lambda: mod.printed_pages('p+p+'), 2)
    case("printed_pages('!pppp++')", lambda: mod.printed_pages('!pppp++'), 4)
