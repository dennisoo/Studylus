def run(mod, case):
    case("grace('abc','.b.ac')", lambda: mod.grace('abc','.b.ac'), 'bac')
    case("grace('ab','....ab')", lambda: mod.grace('ab','....ab'), '')
    case("grace('','abc')", lambda: mod.grace('','abc'), '')
    case("grace('a','')", lambda: mod.grace('a',''), '')
    case("grace('abc','abc')", lambda: mod.grace('abc','abc'), 'abc')
    case("grace('abc','ba')", lambda: mod.grace('abc','ba'), '')
    case("grace('ab','ba.b')", lambda: mod.grace('ab','ba.b'), 'b')
