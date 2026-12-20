def run(mod, case):
    case("parse_int('42')", lambda: mod.parse_int("42"), 42)
    case("parse_int('abc', fallback=-1)", lambda: mod.parse_int("abc", fallback=-1), -1)
    case("parse_int('bad')", lambda: mod.parse_int("bad"), 0)
    case("parse_int('-7')", lambda: mod.parse_int("-7"), -7)
