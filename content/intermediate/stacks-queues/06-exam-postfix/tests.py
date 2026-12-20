def run(mod, case):
    case("evaluate_postfix([3, 4, \"+\", 2, \"*\"])", lambda: mod.evaluate_postfix([3, 4, "+", 2, "*"]), 14)
    case("evaluate_postfix([2, 8, \"-\"])", lambda: mod.evaluate_postfix([2, 8, "-"]), -6)
    case("evaluate_postfix([7])", lambda: mod.evaluate_postfix([7]), 7)
    case("evaluate_postfix([10, 2, 3, \"+\", \"-\"])", lambda: mod.evaluate_postfix([10, 2, 3, "+", "-"]), 5)
    case("evaluate_postfix([2, 3, 4, \"*\", \"+\"])", lambda: mod.evaluate_postfix([2, 3, 4, "*", "+"]), 14)
