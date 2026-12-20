def run(mod, case):
    case("extract_integers('temp: -4C, delta: 12, id: 7')", lambda: mod.extract_integers("temp: -4C, delta: 12, id: 7"), [-4, 12, 7])
    case("extract_integers('none here')", lambda: mod.extract_integers("none here"), [])
    case("extract_integers('0, -15, +99, 100')", lambda: mod.extract_integers("0, -15, +99, 100"), [0, -15, 99, 100])
