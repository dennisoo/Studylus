def run_program(program, case):
    case("Input: 3", lambda: program("3"), "3\n2\n1\nGo!\n")
    case("Input: 1", lambda: program("1"), "1\nGo!\n")
    case("Input: 2", lambda: program("2"), "2\n1\nGo!\n")
