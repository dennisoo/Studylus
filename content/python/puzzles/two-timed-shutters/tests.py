def run(mod, case):
    case("shutters('XXXX')", lambda: mod.shutters('XXXX'), 'A.B.')
    case("shutters('ABAX')", lambda: mod.shutters('ABAX'), 'AA.B')
    case("shutters('')", lambda: mod.shutters(''), '')
    case("shutters('....')", lambda: mod.shutters('....'), '....')
    case("shutters('BBX')", lambda: mod.shutters('BBX'), 'B.A')
    case("shutters('A.XB')", lambda: mod.shutters('A.XB'), 'AA.B')
    case("shutters('XBX.X')", lambda: mod.shutters('XBX.X'), 'AA..B')
