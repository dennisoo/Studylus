def run(mod, case):
    case("rises('abc', ['x', 'ax', 'abz'])", lambda: mod.rises('abc', ['x', 'ax', 'abz']), 1)
    case("rises('abc', ['a', 'ab', 'abc'])", lambda: mod.rises('abc', ['a', 'ab', 'abc']), 0)
    case("rises('', [])", lambda: mod.rises('', []), 0)
    case("rises('ab', ['x', 'ax'])", lambda: mod.rises('ab', ['x', 'ax']), 0)
    case("rises('ab', ['x', 'a', 'abz'])", lambda: mod.rises('ab', ['x', 'a', 'abz']), 2)
    case("rises('ab', ['abz', 'a', 'aq'])", lambda: mod.rises('ab', ['abz', 'a', 'aq']), 0)
