def run(mod, case):
    case("is_present(0)", lambda: mod.is_present(0), True)
    case("is_present('')", lambda: mod.is_present(""), True)
    case("is_present(False)", lambda: mod.is_present(False), True)
    case("is_present(None)", lambda: mod.is_present(None), False)
