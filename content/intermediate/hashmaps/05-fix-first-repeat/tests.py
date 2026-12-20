def run(mod, case):
    case("first_repeat([\"a\", \"b\", \"a\", \"b\"])", lambda: mod.first_repeat(["a", "b", "a", "b"]), "a")
    case("first_repeat([\"a\", \"b\", \"c\"])", lambda: mod.first_repeat(["a", "b", "c"]), None)
    case("first_repeat([])", lambda: mod.first_repeat([]), None)
    case("first_repeat([\"x\", \"x\"])", lambda: mod.first_repeat(["x", "x"]), "x")
    case("first_repeat([\"a\", \"b\", \"b\", \"a\"])", lambda: mod.first_repeat(["a", "b", "b", "a"]), "b")
