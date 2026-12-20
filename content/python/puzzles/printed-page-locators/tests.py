def run(mod, case):
    case("loc('', 0)", lambda: mod.loc('', 0), [])
    case("loc('.8', 0)", lambda: mod.loc('.8', 0), [])
    case("loc('0.2 .2', 0)", lambda: mod.loc('0.2 .2', 0), [2, 2])
    case("loc('1.4 .3', 1)", lambda: mod.loc('1.4 .3', 1), [4, 3])
    case("loc('1.2 0.4 .7', 1)", lambda: mod.loc('1.2 0.4 .7', 1), [2])
    case("loc('01.03', 1)", lambda: mod.loc('01.03', 1), [3])
    case("loc('.4 1.2', 2)", lambda: mod.loc('.4 1.2', 2), [])
