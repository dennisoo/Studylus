def run(mod, case):
    case("correct_scores([5, 1, 3, 5])", lambda: mod.correct_scores([5, 1, 3, 5]), [5, 5, 3, 5])
    case("correct_scores([2, 0, 3])", lambda: mod.correct_scores([2, 0, 3]), [2, 3, 3])
    case("correct_scores([4, 1, 3, 2, 4])", lambda: mod.correct_scores([4, 1, 3, 2, 4]), [4, 4, 3, 4, 4])
    case("correct_scores([2, 2, 3])", lambda: mod.correct_scores([2, 2, 3]), [2, 2, 3])
    case("correct_scores([0])", lambda: mod.correct_scores([0]), [0])
    case("correct_scores([])", lambda: mod.correct_scores([]), [])
