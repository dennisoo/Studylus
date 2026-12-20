def run(mod, case):
    case("count_shared_stop_pairs('ii/xx')", lambda: mod.count_shared_stop_pairs('ii/xx'), 1)
    case("count_shared_stop_pairs('ii/x#')", lambda: mod.count_shared_stop_pairs('ii/x#'), 0)
    case("count_shared_stop_pairs('i/i/.')", lambda: mod.count_shared_stop_pairs('i/i/.'), 1)
    case("count_shared_stop_pairs('')", lambda: mod.count_shared_stop_pairs(''), 0)
    case("count_shared_stop_pairs('ii/..')", lambda: mod.count_shared_stop_pairs('ii/..'), 1)
    case("count_shared_stop_pairs('iii/xx#')", lambda: mod.count_shared_stop_pairs('iii/xx#'), 1)
    case("count_shared_stop_pairs('ii/#./.x')", lambda: mod.count_shared_stop_pairs('ii/#./.x'), 0)
