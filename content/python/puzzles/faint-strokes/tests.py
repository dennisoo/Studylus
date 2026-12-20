def run(mod, case):
    case("replace_underscores('A_a__')", lambda: mod.replace_underscores('A_a__'), 'A_a..')
    case("replace_underscores('_a_b_')", lambda: mod.replace_underscores('_a_b_'), '.a.b.')
    case("replace_underscores('é_é')", lambda: mod.replace_underscores('é_é'), 'é.é')
    case("replace_underscores('a_A')", lambda: mod.replace_underscores('a_A'), 'a_A')
    case("replace_underscores('_')", lambda: mod.replace_underscores('_'), '.')
    case("replace_underscores('')", lambda: mod.replace_underscores(''), '')
    case("replace_underscores('1_1')", lambda: mod.replace_underscores('1_1'), '1.1')
