def run_program(program, case):
    case("Input: 3", lambda: program("3"), "1\n2\n3\n")
    case("Input: 1", lambda: program("1"), "1\n")
    case("Input: 0", lambda: program("0"), "")
