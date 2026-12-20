def run(mod, case):
    case("sum_recursive([3, 7, -2])", lambda: mod.sum_recursive([3, 7, -2]), 8)
    case("sum_recursive([])", lambda: mod.sum_recursive([]), 0)
    case("sum_recursive([5])", lambda: mod.sum_recursive([5]), 5)
    case("sum_recursive([-4, -6])", lambda: mod.sum_recursive([-4, -6]), -10)
