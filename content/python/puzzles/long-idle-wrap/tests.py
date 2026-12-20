def run(mod, case):
    case("finish_ticks([0, 0])", lambda: mod.finish_ticks([0, 0]), [5, 6])
    case("finish_ticks([4, 5])", lambda: mod.finish_ticks([4, 5]), [6, 10])
    case("finish_ticks([0, 6])", lambda: mod.finish_ticks([0, 6]), [5, 10])
    case("finish_ticks([])", lambda: mod.finish_ticks([]), [])
    case("finish_ticks([3])", lambda: mod.finish_ticks([3]), [5])
    case("finish_ticks([0, 5])", lambda: mod.finish_ticks([0, 5]), [5, 6])
    case("finish_ticks([0, 11])", lambda: mod.finish_ticks([0, 11]), [5, 15])
    case("finish_ticks([3, 3, 7])", lambda: mod.finish_ticks([3, 3, 7]), [5, 6, 10])
