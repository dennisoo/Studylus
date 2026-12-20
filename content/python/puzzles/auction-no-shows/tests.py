def run(mod, case):
    case("winning_bid_ids([5, 5, -1])", lambda: mod.winning_bid_ids([5, 5, -1]), [1, 1, 2])
    case("winning_bid_ids([-1, 0, -2])", lambda: mod.winning_bid_ids([-1, 0, -2]), [0, 2, 0])
    case("winning_bid_ids([])", lambda: mod.winning_bid_ids([]), [])
    case("winning_bid_ids([2, 3, -2])", lambda: mod.winning_bid_ids([2, 3, -2]), [1, 2, 1])
    case("winning_bid_ids([-2, 2])", lambda: mod.winning_bid_ids([-2, 2]), [0, 2])
    case("winning_bid_ids([1, -1, -1])", lambda: mod.winning_bid_ids([1, -1, -1]), [1, 0, 0])
