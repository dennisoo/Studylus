def run(mod, case):
    case("record_checkpoint_ids([1, 2, 2])", lambda: mod.record_checkpoint_ids([1, 2, 2]), [1, 2])
    case("record_checkpoint_ids([2, -2, 2, 2])", lambda: mod.record_checkpoint_ids([2, -2, 2, 2]), [2, 2])
    case("record_checkpoint_ids([4, 4, 1, 1])", lambda: mod.record_checkpoint_ids([4, 4, 1, 1]), [4, 4])
    case("record_checkpoint_ids([])", lambda: mod.record_checkpoint_ids([]), [])
    case("record_checkpoint_ids([-1, 1])", lambda: mod.record_checkpoint_ids([-1, 1]), [1])
    case("record_checkpoint_ids([1, 1, -1, 1])", lambda: mod.record_checkpoint_ids([1, 1, -1, 1]), [1, 1])
    case("record_checkpoint_ids([1, 2, -1, 2, 2])", lambda: mod.record_checkpoint_ids([1, 2, -1, 2, 2]), [1, 2, 2])
