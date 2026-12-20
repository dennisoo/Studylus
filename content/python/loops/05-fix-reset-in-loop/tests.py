def run_program(program, case):
    case("Input: 3, 4, 5, 2", lambda: program("3", "4", "5", "2"), "11\n")
    case("Input: 1, 7", lambda: program("1", "7"), "7\n")
    case("Input: 2, -3, 8", lambda: program("2", "-3", "8"), "5\n")
