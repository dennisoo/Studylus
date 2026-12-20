def run(mod, case):
    case("count_queens(4)", lambda: mod.count_queens(4), 2)
    case("count_queens(1)", lambda: mod.count_queens(1), 1)
    case("count_queens(2)", lambda: mod.count_queens(2), 0)
    case("count_queens(3)", lambda: mod.count_queens(3), 0)
    case("count_queens(5)", lambda: mod.count_queens(5), 10)
    case("count_queens(6)", lambda: mod.count_queens(6), 4)
