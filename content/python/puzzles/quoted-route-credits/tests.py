def run(mod, case):
    case("count_balanced_bars('|:/|')", lambda: mod.count_balanced_bars('|:/|'), 1)
    case("count_balanced_bars('||')", lambda: mod.count_balanced_bars('||'), 0)
    case("count_balanced_bars(\"|'/:|'|\")", lambda: mod.count_balanced_bars("|'/:|'|"), 0)
    case("count_balanced_bars('')", lambda: mod.count_balanced_bars(''), 0)
    case("count_balanced_bars('|:/|:/|')", lambda: mod.count_balanced_bars('|:/|:/|'), 3)
    case("count_balanced_bars('|:|/|')", lambda: mod.count_balanced_bars('|:|/|'), 1)
    case("count_balanced_bars(\"|'/':/|\")", lambda: mod.count_balanced_bars("|'/':/|"), 1)
    case("count_balanced_bars(\"|:'|\")", lambda: mod.count_balanced_bars("|:'|"), 0)
