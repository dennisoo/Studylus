def run(mod, case):
    case("factorial(4)", lambda: mod.factorial(4), 24)
    case("factorial(0)", lambda: mod.factorial(0), 1)
    case("factorial(1)", lambda: mod.factorial(1), 1)
    case("factorial(5)", lambda: mod.factorial(5), 120)
