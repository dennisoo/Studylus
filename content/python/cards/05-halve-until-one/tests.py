def run(mod, case):
    case("halve_steps(8)", lambda: mod.halve_steps(8), 3)
    case("halve_steps(1)", lambda: mod.halve_steps(1), 0)
    case("halve_steps(5)", lambda: mod.halve_steps(5), 2)
