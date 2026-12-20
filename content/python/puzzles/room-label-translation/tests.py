def run(mod, case):
    case("valid_replacements('x:??', 'x:ab', 'abc')", lambda: mod.valid_replacements('x:??', 'x:ab', 'abc'), 'ab')
    case("valid_replacements('?:?', '?:b', 'ba')", lambda: mod.valid_replacements('?:?', '?:b', 'ba'), 'ab')
    case("valid_replacements('x:??', 'x:bb', 'ab')", lambda: mod.valid_replacements('x:??', 'x:bb', 'ab'), 'b')
    case("valid_replacements('??', 'ab', 'ab')", lambda: mod.valid_replacements('??', 'ab', 'ab'), '')
    case("valid_replacements('x:?|:?', 'x:a|:b', 'a')", lambda: mod.valid_replacements('x:?|:?', 'x:a|:b', 'a'), 'a')
    case("valid_replacements(r'\\\\:?', r'\\\\:a', 'a')", lambda: mod.valid_replacements(r'\\:?', r'\\:a', 'a'), 'a')
    case("valid_replacements(':??', 'x:aa', 'a')", lambda: mod.valid_replacements(':??', 'x:aa', 'a'), '')
