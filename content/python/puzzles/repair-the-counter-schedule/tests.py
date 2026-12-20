def run(mod, case):
    case("clipped_schedule_sum(-3, 2, 5)", lambda: mod.clipped_schedule_sum(-3, 2, 5), 10)
    case("clipped_schedule_sum(10, -2, 4)", lambda: mod.clipped_schedule_sum(10, -2, 4), 20)
    case("clipped_schedule_sum(3, 0, 3)", lambda: mod.clipped_schedule_sum(3, 0, 3), 9)
    case("clipped_schedule_sum(0, 5, 0)", lambda: mod.clipped_schedule_sum(0, 5, 0), 0)
    case("clipped_schedule_sum(5, -3, 3)", lambda: mod.clipped_schedule_sum(5, -3, 3), 6)
    case("clipped_schedule_sum(1, -1, 1)", lambda: mod.clipped_schedule_sum(1, -1, 1), 1)
    case("clipped_schedule_sum(9, 0, 4)", lambda: mod.clipped_schedule_sum(9, 0, 4), 26)
    case("clipped_schedule_sum(-8, -2, 5)", lambda: mod.clipped_schedule_sum(-8, -2, 5), 4)
