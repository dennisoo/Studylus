def run_program(program, case):
    case("Input: 50", lambda: program("50"), "0\n")
    case("Input: 20", lambda: program("20"), "4\n")
    case("Input: 49", lambda: program("49"), "4\n")
    case("Input: 19", lambda: program("19"), "6\n")
