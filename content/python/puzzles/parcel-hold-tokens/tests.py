def run(mod, case):
    case("collect('A|aA')", lambda: mod.collect('A|aA'), 'a')
    case("collect('AB|baAB')", lambda: mod.collect('AB|baAB'), 'ba')
    case("collect('')", lambda: mod.collect(''), '')
    case("collect('AAaa')", lambda: mod.collect('AAaa'), '')
    case("collect('A||aaAA|aA')", lambda: mod.collect('A||aaAA|aA'), 'aa')
    case("collect('A|a|aA')", lambda: mod.collect('A|a|aA'), 'a')
    case("collect('AA|aaA')", lambda: mod.collect('AA|aaA'), 'a')
