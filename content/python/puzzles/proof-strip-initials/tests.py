def run(mod, case):
    case("proof('A bat! A ape?')", lambda: mod.proof('A bat! A ape?'), [1])
    case("proof('...7! Ax! Q z')", lambda: mod.proof('...7! Ax! Q z'), [2])
    case("proof('AB, ac')", lambda: mod.proof('AB, ac'), [])
    case("proof('a.Z q')", lambda: mod.proof('a.Z q'), [2])
    case("proof('?12...')", lambda: mod.proof('?12...'), [])
    case("proof('a b1')", lambda: mod.proof('a b1'), [1])
