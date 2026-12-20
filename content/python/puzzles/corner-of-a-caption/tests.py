def run(mod, case):
    case("centered_substring('xabya', 'a', 'b')", lambda: mod.centered_substring('xabya', 'a', 'b'), 'ab')
    case("centered_substring('xaby', 'b', 'a')", lambda: mod.centered_substring('xaby', 'b', 'a'), '')
    case("centered_substring('aabx', 'a', 'b')", lambda: mod.centered_substring('aabx', 'a', 'b'), 'ab')
    case("centered_substring('abxab', 'a', 'b')", lambda: mod.centered_substring('abxab', 'a', 'b'), 'abxa')
    case("centered_substring('a', 'a', 'a')", lambda: mod.centered_substring('a', 'a', 'a'), '')
    case("centered_substring('', 'a', 'b')", lambda: mod.centered_substring('', 'a', 'b'), '')
    case("centered_substring('xaxay', 'a', 'a')", lambda: mod.centered_substring('xaxay', 'a', 'a'), 'axa')
