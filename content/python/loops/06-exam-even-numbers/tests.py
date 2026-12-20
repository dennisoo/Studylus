def run_program(program, case):
    case("Input: 6", lambda: program("6"), "2\n4\n6\n")
    case("Input: 5", lambda: program("5"), "2\n4\n")
    case("Input: 1", lambda: program("1"), "")
