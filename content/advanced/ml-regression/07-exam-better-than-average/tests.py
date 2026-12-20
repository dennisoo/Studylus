def run(mod, case):
    case("score([1, 2, 3], [1, 2, 3])", lambda: mod.score([1, 2, 3], [1, 2, 3]), 1.0)
    case("score([1, 2, 3], [2, 2, 2])", lambda: mod.score([1, 2, 3], [2, 2, 2]), 0.0)
    case("score([22, 28, 42, 48], [21, 30, 40, 49])", lambda: mod.score([22, 28, 42, 48], [21, 30, 40, 49]), 0.98)
    case("score([1, 2, 3], [3, 2, 1])", lambda: mod.score([1, 2, 3], [3, 2, 1]), -3.0)
    case("score([0, 10], [4, 10])", lambda: mod.score([0, 10], [4, 10]), 0.68)
