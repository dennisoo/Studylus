def run(mod, case):
    case("cuts('123/321')", lambda: mod.cuts('123/321'), 2)
    case("cuts('000/000')", lambda: mod.cuts('000/000'), 4)
    case("cuts('')", lambda: mod.cuts(''), 0)
    case("cuts('123')", lambda: mod.cuts('123'), 0)
    case("cuts('1/1')", lambda: mod.cuts('1/1'), 0)
    case("cuts('00/01')", lambda: mod.cuts('00/01'), 0)
    case("cuts('103/201/010')", lambda: mod.cuts('103/201/010'), 2)
    case("cuts('0000/0000/0000')", lambda: mod.cuts('0000/0000/0000'), 18)
