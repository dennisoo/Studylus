def run(mod, case):
    case("shortest_path({\"a\": [\"c\", \"b\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\", \"e\"], \"d\": [\"b\", \"e\"], \"e\": [\"c\", \"d\"]}, \"a\", \"e\")", lambda: mod.shortest_path({"a": ["c", "b"], "b": ["a", "d"], "c": ["a", "e"], "d": ["b", "e"], "e": ["c", "d"]}, "a", "e"), ["a", "c", "e"])
    case("shortest_path({\"a\": [\"b\"], \"b\": [\"a\"], \"c\": [\"d\"], \"d\": [\"c\"]}, \"a\", \"d\")", lambda: mod.shortest_path({"a": ["b"], "b": ["a"], "c": ["d"], "d": ["c"]}, "a", "d"), None)
    case("shortest_path({\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\", \"e\"], \"d\": [\"b\", \"e\"], \"e\": [\"d\", \"c\"]}, \"a\", \"e\")", lambda: mod.shortest_path({"a": ["b", "c"], "b": ["a", "d"], "c": ["a", "e"], "d": ["b", "e"], "e": ["d", "c"]}, "a", "e"), ["a", "c", "e"])
    case("shortest_path({\"a\": [\"b\"], \"b\": [\"a\"]}, \"a\", \"a\")", lambda: mod.shortest_path({"a": ["b"], "b": ["a"]}, "a", "a"), ["a"])
    case("shortest_path({\"a\": [\"b\"], \"b\": [\"a\"]}, \"b\", \"a\")", lambda: mod.shortest_path({"a": ["b"], "b": ["a"]}, "b", "a"), ["b", "a"])
    case("shortest_path({\"a\": [\"b\"], \"b\": [\"a\", \"c\"], \"c\": [\"b\", \"d\"], \"d\": [\"c\"]}, \"d\", \"a\")", lambda: mod.shortest_path({"a": ["b"], "b": ["a", "c"], "c": ["b", "d"], "d": ["c"]}, "d", "a"), ["d", "c", "b", "a"])
    case("shortest_path({\"a\": [\"b\"], \"b\": [\"c\"], \"c\": [\"a\"]}, \"c\", \"b\")", lambda: mod.shortest_path({"a": ["b"], "b": ["c"], "c": ["a"]}, "c", "b"), ["c", "a", "b"])
    case("shortest_path({\"a\": [\"b\"], \"b\": []}, \"b\", \"a\")", lambda: mod.shortest_path({"a": ["b"], "b": []}, "b", "a"), None)


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.shortest_path({i: [i + 1] if i + 1 < n else [] for i in range(n)}, 0, n - 1)
