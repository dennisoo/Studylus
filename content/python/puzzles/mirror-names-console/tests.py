def run(mod, case):
    case("plates('aab','a','L')", lambda: mod.plates('aab','a','L'), 'ba')
    case("plates('ab','ab','LR')", lambda: mod.plates('ab','ab','LR'), 'ba')
    case("plates('a','a','')", lambda: mod.plates('a','a',''), 'aa')
    case("plates('aa','a','LL')", lambda: mod.plates('aa','a','LL'), 'aa')
    case("plates('abbc','a','LLL')", lambda: mod.plates('abbc','a','LLL'), 'ca')
    case("plates('ab','ba','RL')", lambda: mod.plates('ab','ba','RL'), 'ab')
    case("plates('b','aab','RR')", lambda: mod.plates('b','aab','RR'), 'ba')
