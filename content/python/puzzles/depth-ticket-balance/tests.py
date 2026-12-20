def run(mod, case):
    case("direct_child_counts([0, 1, 2, 1])", lambda: mod.direct_child_counts([0, 1, 2, 1]), [2, 1, 0, 0])
    case("direct_child_counts([0, 2])", lambda: mod.direct_child_counts([0, 2]), [-1])
    case("direct_child_counts([])", lambda: mod.direct_child_counts([]), [])
    case("direct_child_counts([1])", lambda: mod.direct_child_counts([1]), [-1])
    case("direct_child_counts([0, 0, 1])", lambda: mod.direct_child_counts([0, 0, 1]), [0, 1, 0])
    case("direct_child_counts([0, 1, 0, 2])", lambda: mod.direct_child_counts([0, 1, 0, 2]), [-1])
    case("direct_child_counts([0, 1, 1])", lambda: mod.direct_child_counts([0, 1, 1]), [2, 0, 0])
