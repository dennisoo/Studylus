def run(mod, case):
    case("final_cart_loads([1, 1])", lambda: mod.final_cart_loads([1, 1]), [3, 0, 1])
    case("final_cart_loads([1, 0, 1])", lambda: mod.final_cart_loads([1, 0, 1]), [3, 1, 0])
    case("final_cart_loads([])", lambda: mod.final_cart_loads([]), [0, 0, 0])
    case("final_cart_loads([3, 0, 3])", lambda: mod.final_cart_loads([3, 0, 3]), [1, 0, 3])
    case("final_cart_loads([-1, 1, -1])", lambda: mod.final_cart_loads([-1, 1, -1]), [1, 0, 0])
    case("final_cart_loads([1, 1, 3])", lambda: mod.final_cart_loads([1, 1, 3]), [3, 0, 3])
