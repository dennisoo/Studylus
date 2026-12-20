def run(mod, case):
    case("count_broken_diagonals('aaa/axa/ccc')", lambda: mod.count_broken_diagonals('aaa/axa/ccc'), 2)
    case("count_broken_diagonals('aaa/aba/ccc')", lambda: mod.count_broken_diagonals('aaa/aba/ccc'), 0)
    case("count_broken_diagonals('')", lambda: mod.count_broken_diagonals(''), 0)
    case("count_broken_diagonals('aa/xx/cc')", lambda: mod.count_broken_diagonals('aa/xx/cc'), 0)
    case("count_broken_diagonals('aaa/aba/dcc')", lambda: mod.count_broken_diagonals('aaa/aba/dcc'), 0)
    case("count_broken_diagonals('aaa/aba/cxd')", lambda: mod.count_broken_diagonals('aaa/aba/cxd'), 0)
    case("count_broken_diagonals('aaa/axa/ccx')", lambda: mod.count_broken_diagonals('aaa/axa/ccx'), 1)
