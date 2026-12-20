def run(mod, case):
    case("find_max([3, 9, 2])", lambda: mod.find_max([3, 9, 2]), 9)
    case("find_max([-8, -3, -10])", lambda: mod.find_max([-8, -3, -10]), -3)
    case("find_max([], fallback=-1)", lambda: mod.find_max([], fallback=-1), -1)
