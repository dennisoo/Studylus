def run(mod, case):
    case("best_pantry_start('...')", lambda: mod.best_pantry_start('...'), 1)
    case("best_pantry_start('#.')", lambda: mod.best_pantry_start('#.'), 1)
    case("best_pantry_start('##')", lambda: mod.best_pantry_start('##'), -1)
    case("best_pantry_start('')", lambda: mod.best_pantry_start(''), -1)
    case("best_pantry_start('.')", lambda: mod.best_pantry_start('.'), 0)
    case("best_pantry_start('..')", lambda: mod.best_pantry_start('..'), 0)
    case("best_pantry_start('.#..')", lambda: mod.best_pantry_start('.#..'), 3)
    case("best_pantry_start('....')", lambda: mod.best_pantry_start('....'), 0)
