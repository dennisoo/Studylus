def run(mod, case):
    case("clamp(15, 0, 10)", lambda: mod.clamp(15, 0, 10), 10)
    case("clamp(5, 0, 10)", lambda: mod.clamp(5, 0, 10), 5)
    case("clamp(-3, 0, 10)", lambda: mod.clamp(-3, 0, 10), 0)
    case("clamp(0, 0, 10)", lambda: mod.clamp(0, 0, 10), 0)
    case("clamp(10, 0, 10)", lambda: mod.clamp(10, 0, 10), 10)
