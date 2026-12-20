def run(mod, case):
    case("cheapest_coupon_route([0, 1, 3, 0, 1, 2, 3, 1])", lambda: mod.cheapest_coupon_route([0, 1, 3, 0, 1, 2, 3, 1]), 4)
    case("cheapest_coupon_route([0, 2, 4, 0])", lambda: mod.cheapest_coupon_route([0, 2, 4, 0]), 4)
    case("cheapest_coupon_route([])", lambda: mod.cheapest_coupon_route([]), -1)
    case("cheapest_coupon_route([0, 1, 1, 0, 1, 2, 1, 1])", lambda: mod.cheapest_coupon_route([0, 1, 1, 0, 1, 2, 1, 1]), 1)
    case("cheapest_coupon_route([0, 1, 3, 1, 1, 2, 3, 1])", lambda: mod.cheapest_coupon_route([0, 1, 3, 1, 1, 2, 3, 1]), 6)
    case("cheapest_coupon_route([1, 2, 1, 0])", lambda: mod.cheapest_coupon_route([1, 2, 1, 0]), -1)
    case("cheapest_coupon_route([0, 2, 0, 0])", lambda: mod.cheapest_coupon_route([0, 2, 0, 0]), 0)
