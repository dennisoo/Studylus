def run(mod, case):
    case("labels('B..A.')", lambda: mod.labels('B..A.'), 'ABB')
    case("labels('...A..')", lambda: mod.labels('...A..'), 'ABABA')
    case("labels('')", lambda: mod.labels(''), '')
    case("labels('BBA')", lambda: mod.labels('BBA'), '')
    case("labels('AA.')", lambda: mod.labels('AA.'), 'B')
    case("labels('....')", lambda: mod.labels('....'), 'ABAB')
    case("labels('.B.')", lambda: mod.labels('.B.'), 'AA')
