def run(mod, case):
    case("rubs(['xxaxa'], 'x')", lambda: mod.rubs(['xxaxa'], 'x'), ['aa'])
    case("rubs(['ax', 'xa'], 'x')", lambda: mod.rubs(['ax', 'xa'], 'x'), ['', 'a'])
    case("rubs([], 'x')", lambda: mod.rubs([], 'x'), [])
    case("rubs(['', ''], 'a')", lambda: mod.rubs(['', ''], 'a'), ['', ''])
    case("rubs(['xxx'], 'x')", lambda: mod.rubs(['xxx'], 'x'), [''])
    case("rubs(['ababa'], 'b')", lambda: mod.rubs(['ababa'], 'b'), ['aa'])
    case("rubs(['cat'], 'z')", lambda: mod.rubs(['cat'], 'z'), [''])
    case("rubs(['xbxxcxa'], 'x')", lambda: mod.rubs(['xbxxcxa'], 'x'), ['bca'])
