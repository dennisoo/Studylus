def run_program(program, case):
    case("Input: Ada", lambda: program("Ada"), "Hello, Ada!\n")
    case("Input: Sam", lambda: program("Sam"), "Hello, Sam!\n")
    case("Input: Maya Lin", lambda: program("Maya Lin"), "Hello, Maya Lin!\n")
