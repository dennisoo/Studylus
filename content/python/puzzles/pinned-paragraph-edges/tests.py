def run(mod, case):
    case("first_bracket_body('] [a]')", lambda: mod.first_bracket_body('] [a]'), 'a')
    case("first_bracket_body('[a|[b]')", lambda: mod.first_bracket_body('[a|[b]'), 'b')
    case("first_bracket_body('[a[b|c]d]')", lambda: mod.first_bracket_body('[a[b|c]d]'), 'a[b|c]d')
    case("first_bracket_body('')", lambda: mod.first_bracket_body(''), '')
    case("first_bracket_body('[a[]')", lambda: mod.first_bracket_body('[a[]'), '')
    case("first_bracket_body('[a|b')", lambda: mod.first_bracket_body('[a|b'), '')
    case("first_bracket_body('[|x][c]')", lambda: mod.first_bracket_body('[|x][c]'), 'c')
