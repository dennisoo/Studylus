def run(mod, case):
    case("first_corner_turn('ab/cd', 'abd')", lambda: mod.first_corner_turn('ab/cd', 'abd'), 0)
    case("first_corner_turn('ab/cd', 'cdb')", lambda: mod.first_corner_turn('ab/cd', 'cdb'), 2)
    case("first_corner_turn('ab/cd', 'abc')", lambda: mod.first_corner_turn('ab/cd', 'abc'), -1)
    case("first_corner_turn('', 'abc')", lambda: mod.first_corner_turn('', 'abc'), -1)
    case("first_corner_turn('abc', 'abc')", lambda: mod.first_corner_turn('abc', 'abc'), -1)
    case("first_corner_turn('ab/ba', 'aba')", lambda: mod.first_corner_turn('ab/ba', 'aba'), 0)
    case("first_corner_turn('aaa/abc/aaa', 'bca')", lambda: mod.first_corner_turn('aaa/abc/aaa', 'bca'), -1)
    case("first_corner_turn('ab/ca', 'aca')", lambda: mod.first_corner_turn('ab/ca', 'aca'), 0)
