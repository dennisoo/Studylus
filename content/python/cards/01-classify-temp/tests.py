def run(mod, case):
    case("classify_temp(0)", lambda: mod.classify_temp(0), "freezing")
    case("classify_temp(-4)", lambda: mod.classify_temp(-4), "freezing")
    case("classify_temp(18)", lambda: mod.classify_temp(18), "mild")
    case("classify_temp(25)", lambda: mod.classify_temp(25), "hot")
