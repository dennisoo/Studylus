def run(mod, case):
    case("visit_order({\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\"], \"d\": [\"b\"]}, \"a\")", lambda: mod.visit_order({"a": ["b", "c"], "b": ["a", "d"], "c": ["a"], "d": ["b"]}, "a"), ["a", "b", "c", "d"])
    case("visit_order({\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\"], \"d\": [\"b\"]}, \"d\")", lambda: mod.visit_order({"a": ["b", "c"], "b": ["a", "d"], "c": ["a"], "d": ["b"]}, "d"), ["d", "b", "a", "c"])
    case("visit_order({\"a\": []}, \"a\")", lambda: mod.visit_order({"a": []}, "a"), ["a"])
    case("visit_order({\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\", \"d\"], \"d\": [\"b\", \"c\", \"e\"], \"e\": [\"d\"]}, \"a\")", lambda: mod.visit_order({"a": ["b", "c"], "b": ["a", "d"], "c": ["a", "d"], "d": ["b", "c", "e"], "e": ["d"]}, "a"), ["a", "b", "c", "d", "e"])
    case("visit_order({\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"d\"], \"c\": [\"a\", \"d\"], \"d\": [\"b\", \"c\", \"e\"], \"e\": [\"d\"]}, \"d\")", lambda: mod.visit_order({"a": ["b", "c"], "b": ["a", "d"], "c": ["a", "d"], "d": ["b", "c", "e"], "e": ["d"]}, "d"), ["d", "b", "c", "e", "a"])
    case("visit_order({\"a\": [\"b\"], \"b\": [\"a\"], \"c\": [\"d\"], \"d\": [\"c\"]}, \"c\")", lambda: mod.visit_order({"a": ["b"], "b": ["a"], "c": ["d"], "d": ["c"]}, "c"), ["c", "d"])
    case("visit_order({\"a\": [\"b\"], \"b\": [\"c\"], \"c\": [\"a\"]}, \"b\")", lambda: mod.visit_order({"a": ["b"], "b": ["c"], "c": ["a"]}, "b"), ["b", "c", "a"])
    case("visit_order({0: [2, 1], 1: [0], 2: [0]}, 0)", lambda: mod.visit_order({0: [2, 1], 1: [0], 2: [0]}, 0), [0, 2, 1])

    def keeps_input():
        value = {"a": ["b"], "b": ["a"]}
        result = mod.visit_order(value, "a")
        return [result, value]

    case("Input stays unchanged", keeps_input, [["a", "b"], {"a": ["b"], "b": ["a"]}])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.visit_order({i: [i + 1] if i + 1 < n else [] for i in range(n)}, 0)
