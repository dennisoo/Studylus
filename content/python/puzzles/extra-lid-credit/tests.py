def run(mod, case):
    case("bins_used([3, -3, 2], 5)", lambda: mod.bins_used([3, -3, 2], 5), 2)
    case("bins_used([5, -8], 5)", lambda: mod.bins_used([5, -8], 5), 3)
    case("bins_used([4, -7], 5)", lambda: mod.bins_used([4, -7], 5), -1)
    case("bins_used([0, 0], 5)", lambda: mod.bins_used([0, 0], 5), 0)
    case("bins_used([6], 5)", lambda: mod.bins_used([6], 5), -1)
    case("bins_used([-10], 5)", lambda: mod.bins_used([-10], 5), 2)
    case("bins_used([], 4)", lambda: mod.bins_used([], 4), 0)
