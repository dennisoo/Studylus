def run(mod, case):
    case("recall([1, 1, 0, 0], [1, 0, 0, 0])", lambda: mod.recall([1, 1, 0, 0], [1, 0, 0, 0]), 0.5)
    case("recall([1, 0, 1, 0, 1], [1, 1, 1, 1, 0])", lambda: mod.recall([1, 0, 1, 0, 1], [1, 1, 1, 1, 0]), 0.67)
    case("recall([1, 1, 1], [1, 1, 1])", lambda: mod.recall([1, 1, 1], [1, 1, 1]), 1.0)
    case("recall([1, 0, 0], [0, 0, 0])", lambda: mod.recall([1, 0, 0], [0, 0, 0]), 0.0)
    case("recall([0, 1, 0, 0, 1, 0], [0, 1, 1, 1, 1, 0])", lambda: mod.recall([0, 1, 0, 0, 1, 0], [0, 1, 1, 1, 1, 0]), 1.0)
