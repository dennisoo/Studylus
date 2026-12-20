def run_program(program, case):
    case("Input: 5", lambda: program("5"), "0\n")
    case("Input: 6", lambda: program("6"), "5\n")
    case("Input: 17", lambda: program("17"), "5\n")
    case("Input: 18", lambda: program("18"), "10\n")
