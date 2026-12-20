def run_program(program, case):
    case("Input: 3, 5", lambda: program("3", "5"), "16\n")
    case("Input: 10, 2", lambda: program("10", "2"), "24\n")
    case("Input: 1, 1", lambda: program("1", "1"), "4\n")
