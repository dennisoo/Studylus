def run(mod, case):
    case("dot_total([2, 5], [3, 4])", lambda: mod.dot_total([2, 5], [3, 4]), 26)
    case("dot_total([], [])", lambda: mod.dot_total([], []), 0)
