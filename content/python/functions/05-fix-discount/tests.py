def run(mod, case):
    case("final_price(100, 25)", lambda: mod.final_price(100, 25), 75)
    case("final_price(40, 0)", lambda: mod.final_price(40, 0), 40)
    case("final_price(15, 15)", lambda: mod.final_price(15, 15), 0)
