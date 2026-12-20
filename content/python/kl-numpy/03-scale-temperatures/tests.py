def run(mod, case):
    case("to_fahrenheit([0, 25, 100])", lambda: mod.to_fahrenheit([0, 25, 100]), [32.0, 77.0, 212.0])
    case("to_fahrenheit([])", lambda: mod.to_fahrenheit([]), [])
    case("to_fahrenheit([-40, 10])", lambda: mod.to_fahrenheit([-40, 10]), [-40.0, 50.0])
