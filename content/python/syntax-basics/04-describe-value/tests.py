def run(mod, case):
    case("describe_value(None)", lambda: mod.describe_value(None), "missing")
    case("describe_value(0)", lambda: mod.describe_value(0), "empty")
    case("describe_value('')", lambda: mod.describe_value(""), "empty")
    case("describe_value([])", lambda: mod.describe_value([]), "empty")
    case("describe_value('hi')", lambda: mod.describe_value("hi"), "ok: hi")
    case("describe_value(5)", lambda: mod.describe_value(5), "ok: 5")
