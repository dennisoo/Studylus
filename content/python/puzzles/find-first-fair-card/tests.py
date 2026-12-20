def run(mod, case):
    case("fair(['202', '421'])", lambda: mod.fair(['202', '421']), '421')
    case("fair(['012', '123'])", lambda: mod.fair(['012', '123']), '012')
    case("fair([])", lambda: mod.fair([]), '')
    case("fair(['121', '221'])", lambda: mod.fair(['121', '221']), '')
    case("fair(['101', '101'])", lambda: mod.fair(['101', '101']), '')
    case("fair(['789', '789'])", lambda: mod.fair(['789', '789']), '789')
    case("fair(['112', '123'])", lambda: mod.fair(['112', '123']), '123')
