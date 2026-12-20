def run(mod, case):
    case("flatten_once([[1, 2], [], [3]])", lambda: mod.flatten_once([[1, 2], [], [3]]), [1, 2, 3])
    case("flatten_once([])", lambda: mod.flatten_once([]), [])
