def run(mod, case):
    case("first_accepted_pair('aB', 'aAb')", lambda: mod.first_accepted_pair('aB', 'aAb'), 'ab')
    case("first_accepted_pair('AA', 'AA')", lambda: mod.first_accepted_pair('AA', 'AA'), '')
    case("first_accepted_pair('ab', 'bc')", lambda: mod.first_accepted_pair('ab', 'bc'), 'ab')
    case("first_accepted_pair('', 'a')", lambda: mod.first_accepted_pair('', 'a'), '')
    case("first_accepted_pair('aa', 'aAA')", lambda: mod.first_accepted_pair('aa', 'aAA'), 'aA')
    case("first_accepted_pair('a', 'aaab')", lambda: mod.first_accepted_pair('a', 'aaab'), '')
    case("first_accepted_pair('ABC', 'AbC')", lambda: mod.first_accepted_pair('ABC', 'AbC'), 'AC')
