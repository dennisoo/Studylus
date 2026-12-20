def run(mod, case):
    case("find_position([3, 8, 14, 21, 29], 21)", lambda: mod.find_position([3, 8, 14, 21, 29], 21), 3)
    case("find_position([3, 8, 14, 21, 29], 10)", lambda: mod.find_position([3, 8, 14, 21, 29], 10), None)
    case("find_position([7], 7)", lambda: mod.find_position([7], 7), 0)
    case("find_position([], 5)", lambda: mod.find_position([], 5), None)
    case("find_position([7], 3)", lambda: mod.find_position([7], 3), None)
    case("find_position([3, 8, 14, 21, 29], 3)", lambda: mod.find_position([3, 8, 14, 21, 29], 3), 0)
    case("find_position([3, 8, 14, 21, 29], 29)", lambda: mod.find_position([3, 8, 14, 21, 29], 29), 4)
    case("find_position([3, 8, 14, 21, 29], 8)", lambda: mod.find_position([3, 8, 14, 21, 29], 8), 1)
    case("find_position([3, 8, 14, 21, 29], 50)", lambda: mod.find_position([3, 8, 14, 21, 29], 50), None)
    case("find_position([4, 6], 6)", lambda: mod.find_position([4, 6], 6), 1)


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.find_position(list(range(n)), n)
