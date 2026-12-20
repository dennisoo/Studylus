def run(mod, case):
    case("dedupe_keep_order([3, 1, 3, 2, 1])", lambda: mod.dedupe_keep_order([3, 1, 3, 2, 1]), [3, 1, 2])
    case("dedupe_keep_order([])", lambda: mod.dedupe_keep_order([]), [])
    case("dedupe_keep_order(['b', 'a', 'b'])", lambda: mod.dedupe_keep_order(["b", "a", "b"]), ["b", "a"])
