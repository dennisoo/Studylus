def run(mod, case):
    case("poster_placements('ab/ab', '?/?')", lambda: mod.poster_placements('ab/ab', '?/?'), [0, 1])
    case("poster_placements('ab/ac', '??')", lambda: mod.poster_placements('ab/ac', '??'), [])
    case("poster_placements('aa/ab', '??')", lambda: mod.poster_placements('aa/ab', '??'), [0])
    case("poster_placements('', 'a')", lambda: mod.poster_placements('', 'a'), [])
    case("poster_placements('a', 'aa')", lambda: mod.poster_placements('a', 'aa'), [])
    case("poster_placements('aba', 'a?')", lambda: mod.poster_placements('aba', 'a?'), [0])
    case("poster_placements('aa/aa', '?')", lambda: mod.poster_placements('aa/aa', '?'), [0, 1, 2, 3])
    case("poster_placements('aa/bb', '/')", lambda: mod.poster_placements('aa/bb', '/'), [])
