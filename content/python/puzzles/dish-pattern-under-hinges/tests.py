def run(mod, case):
    case("min_fold_cost('ab', 'a')", lambda: mod.min_fold_cost('ab', 'a'), 2)
    case("min_fold_cost('abba', 'ab')", lambda: mod.min_fold_cost('abba', 'ab'), 1)
    case("min_fold_cost('abcd', 'zz')", lambda: mod.min_fold_cost('abcd', 'zz'), -1)
    case("min_fold_cost('', 'a')", lambda: mod.min_fold_cost('', 'a'), -1)
    case("min_fold_cost('a', 'a')", lambda: mod.min_fold_cost('a', 'a'), 0)
    case("min_fold_cost('aaa', 'a')", lambda: mod.min_fold_cost('aaa', 'a'), 2)
    case("min_fold_cost('baab', 'ab')", lambda: mod.min_fold_cost('baab', 'ab'), 1)
    case("min_fold_cost('abc', 'b')", lambda: mod.min_fold_cost('abc', 'b'), 4)
