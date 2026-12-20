def run(mod, case):
    case("swap_pairs([(1, 'a'), (2, 'b')])", lambda: mod.swap_pairs([(1, "a"), (2, "b")]), [("a", 1), ("b", 2)])
    case("swap_pairs([])", lambda: mod.swap_pairs([]), [])
