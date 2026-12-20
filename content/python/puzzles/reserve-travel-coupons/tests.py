def run(mod, case):
    case("unclaimed_coupon_counts([3, 0, -1])", lambda: mod.unclaimed_coupon_counts([3, 0, -1]), [1, 0, 1])
    case("unclaimed_coupon_counts([2, 0, -1])", lambda: mod.unclaimed_coupon_counts([2, 0, -1]), [1, 0, 0])
    case("unclaimed_coupon_counts([])", lambda: mod.unclaimed_coupon_counts([]), [])
    case("unclaimed_coupon_counts([0, -1])", lambda: mod.unclaimed_coupon_counts([0, -1]), [0, 0])
    case("unclaimed_coupon_counts([1, 8, 0])", lambda: mod.unclaimed_coupon_counts([1, 8, 0]), [1, 1, 0])
    case("unclaimed_coupon_counts([7, 3, 0, -1, 0])", lambda: mod.unclaimed_coupon_counts([7, 3, 0, -1, 0]), [1, 2, 1, 2, 0])
