def run(mod, case):
    case("offsetting_step_pairs([4, 3, 5])", lambda: mod.offsetting_step_pairs([4, 3, 5]), 1)
    case("offsetting_step_pairs([1, 0, 4])", lambda: mod.offsetting_step_pairs([1, 0, 4]), 1)
    case("offsetting_step_pairs([4, 5])", lambda: mod.offsetting_step_pairs([4, 5]), 0)
    case("offsetting_step_pairs([])", lambda: mod.offsetting_step_pairs([]), 0)
    case("offsetting_step_pairs([0, 0, 0])", lambda: mod.offsetting_step_pairs([0, 0, 0]), 1)
    case("offsetting_step_pairs([1, 1, 4, 4])", lambda: mod.offsetting_step_pairs([1, 1, 4, 4]), 3)
    case("offsetting_step_pairs([3, 2, 2, 3, 2])", lambda: mod.offsetting_step_pairs([3, 2, 2, 3, 2]), 3)
