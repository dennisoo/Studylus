def run(mod, case):
    case("adjusted_pallet_share([1, 1, 8])", lambda: mod.adjusted_pallet_share([1, 1, 8]), 1)
    case("adjusted_pallet_share([1, 1, 2])", lambda: mod.adjusted_pallet_share([1, 1, 2]), -1)
    case("adjusted_pallet_share([8])", lambda: mod.adjusted_pallet_share([8]), -1)
    case("adjusted_pallet_share([])", lambda: mod.adjusted_pallet_share([]), -1)
    case("adjusted_pallet_share([2, 2])", lambda: mod.adjusted_pallet_share([2, 2]), -1)
    case("adjusted_pallet_share([0, 3, 3])", lambda: mod.adjusted_pallet_share([0, 3, 3]), -1)
    case("adjusted_pallet_share([0, 9])", lambda: mod.adjusted_pallet_share([0, 9]), 0)
    case("adjusted_pallet_share([3, 4])", lambda: mod.adjusted_pallet_share([3, 4]), -1)
