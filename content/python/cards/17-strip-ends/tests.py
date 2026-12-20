def run(mod, case):
    case("trim_ends([1, 2, 3, 4])", lambda: mod.trim_ends([1, 2, 3, 4]), [2, 3])
    case("trim_ends([1])", lambda: mod.trim_ends([1]), [])
    case("trim_ends([])", lambda: mod.trim_ends([]), [])
