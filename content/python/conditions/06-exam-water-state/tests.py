def run_program(program, case):
    case("Input: 0", lambda: program("0"), "ice\n")
    case("Input: -5", lambda: program("-5"), "ice\n")
    case("Input: 25", lambda: program("25"), "water\n")
    case("Input: 100", lambda: program("100"), "steam\n")
