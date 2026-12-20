def run(mod, case):
    case("apply_discount(50)", lambda: mod.apply_discount(50), 45.0)
    case("apply_discount(50, rate=0.25)", lambda: mod.apply_discount(50, rate=0.25), 37.5)
    case("apply_discount(100, 0)", lambda: mod.apply_discount(100, 0), 100)
