def run(mod, case):
    case("type_keys([\"a\", \"b\", \"undo\", \"c\"])", lambda: mod.type_keys(["a", "b", "undo", "c"]), "ac")
    case("type_keys([\"undo\", \"a\"])", lambda: mod.type_keys(["undo", "a"]), "a")
    case("type_keys([])", lambda: mod.type_keys([]), "")
    case("type_keys([\"a\", \"b\", \"c\", \"undo\", \"undo\"])", lambda: mod.type_keys(["a", "b", "c", "undo", "undo"]), "a")
    case("type_keys([\"a\", \"undo\", \"undo\", \"b\"])", lambda: mod.type_keys(["a", "undo", "undo", "b"]), "b")
