def run(mod, case):
    case("greet('Ada')", lambda: mod.greet("Ada"), "Hello, Ada!")
    case("greet('Sam')", lambda: mod.greet("Sam"), "Hello, Sam!")
    case("greet('')", lambda: mod.greet(""), "Hello, !")
