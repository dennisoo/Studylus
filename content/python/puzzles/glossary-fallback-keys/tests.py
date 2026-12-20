def run(mod, case):
    case("fallback_keys('aaa aab', 'a aa b')", lambda: mod.fallback_keys('aaa aab', 'a aa b'), ['a', 'aa'])
    case("fallback_keys('a', 'a')", lambda: mod.fallback_keys('a', 'a'), [''])
    case("fallback_keys('aa aa', 'a')", lambda: mod.fallback_keys('aa aa', 'a'), ['a', ''])
    case("fallback_keys('aaa aaa', 'a aa')", lambda: mod.fallback_keys('aaa aaa', 'a aa'), ['aa', 'a'])
    case("fallback_keys('bb', 'b')", lambda: mod.fallback_keys('bb', 'b'), ['b'])
    case("fallback_keys('xy', 'x')", lambda: mod.fallback_keys('xy', 'x'), [''])
    case("fallback_keys('', 'a')", lambda: mod.fallback_keys('', 'a'), [])
