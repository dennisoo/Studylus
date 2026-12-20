def run(mod, case):
    case("shade('ab', 'ba')", lambda: mod.shade('ab', 'ba'), 'ab')
    case("shade('abb', 'a')", lambda: mod.shade('abb', 'a'), 'b')
    case("shade('', '')", lambda: mod.shade('', ''), '')
    case("shade('zz', '')", lambda: mod.shade('zz', ''), 'z')
    case("shade('aba', 'aba')", lambda: mod.shade('aba', 'aba'), 'ab')
    case("shade('ac', 'bd')", lambda: mod.shade('ac', 'bd'), '')
    case("shade('aba', 'baa')", lambda: mod.shade('aba', 'baa'), 'ab')
    case("shade('ba', 'ab')", lambda: mod.shade('ba', 'ab'), 'ab')
