def run(mod, case):
    case("invert_dict({'a': 1, 'b': 2})", lambda: mod.invert_dict({"a": 1, "b": 2}), {1: "a", 2: "b"})
    case("invert_dict({})", lambda: mod.invert_dict({}), {})
