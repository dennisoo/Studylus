def run(mod, case):
    case("pair_sums([1, 2, 3], [10, 20])", lambda: mod.pair_sums([1, 2, 3], [10, 20]), [11, 22])
    case("pair_sums([], [1])", lambda: mod.pair_sums([], [1]), [])
    case("pair_sums([4], [5, 6])", lambda: mod.pair_sums([4], [5, 6]), [9])
