def run(mod, case):
    case("remaining_work(5, 5, 4)", lambda: mod.remaining_work(5, 5, 4), [2, 4])
    case("remaining_work(0, 5, 4)", lambda: mod.remaining_work(0, 5, 4), [0, 2])
    case("remaining_work(1, 0, 2)", lambda: mod.remaining_work(1, 0, 2), [0, 0])
    case("remaining_work(0, 0, 0)", lambda: mod.remaining_work(0, 0, 0), [0, 0])
    case("remaining_work(1, 5, 4)", lambda: mod.remaining_work(1, 5, 4), [0, 3])
    case("remaining_work(9, 9, 12)", lambda: mod.remaining_work(9, 9, 12), [0, 6])
    case("remaining_work(0, 20, 12)", lambda: mod.remaining_work(0, 20, 12), [0, 11])
    case("remaining_work(5, 1, 5)", lambda: mod.remaining_work(5, 1, 5), [1, 0])
