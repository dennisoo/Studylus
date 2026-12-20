def run(mod, case):
    case("fill('', '')", lambda: mod.fill('', ''), '')
    case("fill('?', '')", lambda: mod.fill('?', ''), 'a')
    case("fill('??', 'bc')", lambda: mod.fill('??', 'bc'), 'bc')
    case("fill('???', 'ab ba')", lambda: mod.fill('???', 'ab ba'), 'aba')
    case("fill('a?c', 'ab bc')", lambda: mod.fill('a?c', 'ab bc'), 'abc')
    case("fill('bb', 'ab ba')", lambda: mod.fill('bb', 'ab ba'), '')
    case("fill('c', 'aa')", lambda: mod.fill('c', 'aa'), 'c')
    case("fill('??', 'ba ab ab')", lambda: mod.fill('??', 'ba ab ab'), 'ab')
