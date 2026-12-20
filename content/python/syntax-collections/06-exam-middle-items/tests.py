def run(mod, case):
    case("middle_items([10, 20, 30, 40])", lambda: mod.middle_items([10, 20, 30, 40]), [20, 30])
    case("middle_items([10, 20])", lambda: mod.middle_items([10, 20]), [])
    case("middle_items([10])", lambda: mod.middle_items([10]), [])
    case("middle_items([])", lambda: mod.middle_items([]), [])
