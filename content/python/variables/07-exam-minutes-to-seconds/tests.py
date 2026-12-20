def run_program(program, case):
    case("Input: 2, 15", lambda: program("2", "15"), "135 seconds\n")
    case("Input: 0, 45", lambda: program("0", "45"), "45 seconds\n")
    case("Input: 1, 0", lambda: program("1", "0"), "60 seconds\n")
