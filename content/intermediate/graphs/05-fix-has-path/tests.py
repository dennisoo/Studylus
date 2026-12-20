def run(mod, case):
    case("has_path({\"a\": [\"b\", \"c\"], \"b\": [\"a\"], \"c\": [\"a\", \"d\"], \"d\": [\"c\"]}, \"a\", \"d\")", lambda: mod.has_path({"a": ["b", "c"], "b": ["a"], "c": ["a", "d"], "d": ["c"]}, "a", "d"), True)
    case("has_path({\"a\": [\"b\"], \"b\": [\"a\"], \"c\": [\"d\"], \"d\": [\"c\"]}, \"a\", \"d\")", lambda: mod.has_path({"a": ["b"], "b": ["a"], "c": ["d"], "d": ["c"]}, "a", "d"), False)
    case("has_path({\"a\": [\"b\", \"c\"], \"b\": [\"a\"], \"c\": [\"a\", \"d\"], \"d\": [\"c\"]}, \"d\", \"b\")", lambda: mod.has_path({"a": ["b", "c"], "b": ["a"], "c": ["a", "d"], "d": ["c"]}, "d", "b"), True)
    case("has_path({\"a\": []}, \"a\", \"a\")", lambda: mod.has_path({"a": []}, "a", "a"), True)
    case("has_path({\"a\": [], \"b\": []}, \"a\", \"b\")", lambda: mod.has_path({"a": [], "b": []}, "a", "b"), False)
    case("has_path({\"a\": [\"b\"], \"b\": [\"c\"], \"c\": [\"a\"]}, \"a\", \"c\")", lambda: mod.has_path({"a": ["b"], "b": ["c"], "c": ["a"]}, "a", "c"), True)
    case("has_path({\"a\": [\"b\"], \"b\": []}, \"b\", \"a\")", lambda: mod.has_path({"a": ["b"], "b": []}, "b", "a"), False)
    case("has_path({\"a\": [\"b\", \"c\", \"d\"], \"b\": [], \"c\": [], \"d\": [\"e\"], \"e\": []}, \"a\", \"e\")", lambda: mod.has_path({"a": ["b", "c", "d"], "b": [], "c": [], "d": ["e"], "e": []}, "a", "e"), True)
