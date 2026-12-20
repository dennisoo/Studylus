def run(mod, case):
    case("parse_port('8080')", lambda: mod.parse_port("8080"), 8080)
    case("parse_port('abc')", lambda: mod.parse_port("abc"), None)
    case("parse_port('65535')", lambda: mod.parse_port("65535"), 65535)
    case("parse_port('1')", lambda: mod.parse_port("1"), 1)
    case("parse_port('0')", lambda: mod.parse_port("0"), None)
    case("parse_port('70000')", lambda: mod.parse_port("70000"), None)
    case("parse_port('')", lambda: mod.parse_port(""), None)
