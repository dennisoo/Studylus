def run_program(program, case):
    case("Input: 4", lambda: program("4"), "10\n")
    case("Input: 1", lambda: program("1"), "1\n")
    case("Input: 0", lambda: program("0"), "0\n")
    case("Input: 6", lambda: program("6"), "21\n")
