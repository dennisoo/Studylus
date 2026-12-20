def run(mod, case):
    case("register_history([4, -1, -1])", lambda: mod.register_history([4, -1, -1]), [4, 0, 4])
    case("register_history([2, 2, -1])", lambda: mod.register_history([2, 2, -1]), [2, 2, 0])
    case("register_history([-1])", lambda: mod.register_history([-1]), [0])
    case("register_history([])", lambda: mod.register_history([]), [])
    case("register_history([0, -1])", lambda: mod.register_history([0, -1]), [0, 0])
    case("register_history([1, 2, -1, 3, -1])", lambda: mod.register_history([1, 2, -1, 3, -1]), [1, 2, 1, 3, 1])
    case("register_history([5, -1, 0, -1])", lambda: mod.register_history([5, -1, 0, -1]), [5, 0, 0, 5])
