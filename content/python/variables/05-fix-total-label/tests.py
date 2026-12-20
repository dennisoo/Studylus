def run_program(program, case):
    case("Input: 4, 3", lambda: program("4", "3"), "Total: 12\n")
    case("Input: 7, 0", lambda: program("7", "0"), "Total: 0\n")
    case("Input: 15, 2", lambda: program("15", "2"), "Total: 30\n")
