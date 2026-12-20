def run_program(program, case):
    case("Input: 3, 5", lambda: program("3", "5"), "8\n")
    case("Input: -4, 10", lambda: program("-4", "10"), "6\n")
    case("Input: 0, 0", lambda: program("0", "0"), "0\n")
    case("Input: 12, 30", lambda: program("12", "30"), "42\n")
