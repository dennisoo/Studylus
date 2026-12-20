def run(mod, case):
    case("first_unopened_close('aAA')", lambda: mod.first_unopened_close('aAA'), 2)
    case("first_unopened_close('aaA')", lambda: mod.first_unopened_close('aaA'), -1)
    case("first_unopened_close('abAB')", lambda: mod.first_unopened_close('abAB'), -1)
    case("first_unopened_close('')", lambda: mod.first_unopened_close(''), -1)
    case("first_unopened_close('aaAA')", lambda: mod.first_unopened_close('aaAA'), 3)
    case("first_unopened_close('aAaA')", lambda: mod.first_unopened_close('aAaA'), -1)
    case("first_unopened_close('aB')", lambda: mod.first_unopened_close('aB'), 1)
    case("first_unopened_close('aabBA')", lambda: mod.first_unopened_close('aabBA'), -1)
