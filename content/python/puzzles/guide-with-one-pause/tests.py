def run(mod, case):
    case("pause('aba', '....')", lambda: mod.pause('aba', '....'), 2)
    case("pause('abc', 'abbc')", lambda: mod.pause('abc', 'abbc'), 1)
    case("pause('', '.')", lambda: mod.pause('', '.'), 0)
    case("pause('a', 'ab')", lambda: mod.pause('a', 'ab'), 0)
    case("pause('aba', 'a.ba')", lambda: mod.pause('aba', 'a.ba'), 2)
    case("pause('ab', '.bb')", lambda: mod.pause('ab', '.bb'), 1)
    case("pause('aa', 'aaa')", lambda: mod.pause('aa', 'aaa'), 1)
    case("pause('aba','aaaa')", lambda: mod.pause('aba','aaaa'), 0)
