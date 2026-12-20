def run(mod, case):
    case("return_span('')", lambda: mod.return_span(''), '')
    case("return_span('a')", lambda: mod.return_span('a'), '')
    case("return_span('aaXYaZ')", lambda: mod.return_span('aaXYaZ'), 'XY')
    case("return_span('aXaba')", lambda: mod.return_span('aXaba'), 'X')
    case("return_span('aaa')", lambda: mod.return_span('aaa'), '')
    case("return_span('aaXy')", lambda: mod.return_span('aaXy'), '')
    case("return_span('  x y ')", lambda: mod.return_span('  x y '), 'x')
    case("return_span('AaA')", lambda: mod.return_span('AaA'), 'a')
