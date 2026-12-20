def run(mod, case):
    case("finish_order([[\"a\", 5], [\"b\", 2], [\"c\", 3]], 2)", lambda: mod.finish_order([["a", 5], ["b", 2], ["c", 3]], 2), ["b", "c", "a"])
    case("finish_order([[\"a\", 2], [\"b\", 1]], 2)", lambda: mod.finish_order([["a", 2], ["b", 1]], 2), ["a", "b"])
    case("finish_order([], 3)", lambda: mod.finish_order([], 3), [])
    case("finish_order([[\"a\", 4], [\"b\", 4]], 3)", lambda: mod.finish_order([["a", 4], ["b", 4]], 3), ["a", "b"])
    case("finish_order([[\"a\", 9], [\"b\", 1], [\"c\", 4]], 3)", lambda: mod.finish_order([["a", 9], ["b", 1], ["c", 4]], 3), ["b", "c", "a"])
