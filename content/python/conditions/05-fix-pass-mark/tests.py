def run_program(program, case):
    case("Input: 50", lambda: program("50"), "pass\n")
    case("Input: 49", lambda: program("49"), "retry\n")
    case("Input: 80", lambda: program("80"), "pass\n")
