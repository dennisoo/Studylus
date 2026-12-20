def run(mod, case):
    case("smallest_clear_cover('aba', 'aa')", lambda: mod.smallest_clear_cover('aba', 'aa'), [3, 0])
    case("smallest_clear_cover('a#b', 'ab')", lambda: mod.smallest_clear_cover('a#b', 'ab'), [])
    case("smallest_clear_cover('ab/ba', 'ab')", lambda: mod.smallest_clear_cover('ab/ba', 'ab'), [2, 0])
    case("smallest_clear_cover('', 'a')", lambda: mod.smallest_clear_cover('', 'a'), [])
    case("smallest_clear_cover('ab', '')", lambda: mod.smallest_clear_cover('ab', ''), [])
    case("smallest_clear_cover('aa/ba', 'aa')", lambda: mod.smallest_clear_cover('aa/ba', 'aa'), [2, 0])
    case("smallest_clear_cover('b#a/aaa', 'ab')", lambda: mod.smallest_clear_cover('b#a/aaa', 'ab'), [2, 0])
    case("smallest_clear_cover('aa/bb', 'aabb')", lambda: mod.smallest_clear_cover('aa/bb', 'aabb'), [4, 0])
