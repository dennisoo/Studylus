def run_program(program, case):
    case("Input: 7", lambda: program("7"), "positive\n")
    case("Input: 0", lambda: program("0"), "zero\n")
    case("Input: -3", lambda: program("-3"), "negative\n")
    case("Input: 1", lambda: program("1"), "positive\n")
