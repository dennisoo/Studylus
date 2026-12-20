def run(mod, case):
    case("round_price_correction(148)", lambda: mod.round_price_correction(148), 15)
    case("round_price_correction(-148)", lambda: mod.round_price_correction(-148), -15)
    case("round_price_correction(144)", lambda: mod.round_price_correction(144), 14)
    case("round_price_correction(0)", lambda: mod.round_price_correction(0), 0)
    case("round_price_correction(7)", lambda: mod.round_price_correction(7), 1)
    case("round_price_correction(-1)", lambda: mod.round_price_correction(-1), -1)
    case("round_price_correction(-51)", lambda: mod.round_price_correction(-51), -5)
    case("round_price_correction(-291)", lambda: mod.round_price_correction(-291), -29)
