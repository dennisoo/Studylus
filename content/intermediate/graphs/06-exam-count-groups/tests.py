def run(mod, case):
    case("count_groups({\"a\": [\"b\"], \"b\": [\"a\"], \"c\": []})", lambda: mod.count_groups({"a": ["b"], "b": ["a"], "c": []}), 2)
    case("count_groups({})", lambda: mod.count_groups({}), 0)
    case("count_groups({\"a\": []})", lambda: mod.count_groups({"a": []}), 1)
    case("count_groups({\"a\": [\"b\"], \"b\": [\"a\", \"c\"], \"c\": [\"b\", \"d\"], \"d\": [\"c\"]})", lambda: mod.count_groups({"a": ["b"], "b": ["a", "c"], "c": ["b", "d"], "d": ["c"]}), 1)
    case("count_groups({\"a\": [\"b\", \"c\"], \"b\": [\"a\", \"c\"], \"c\": [\"a\", \"b\"]})", lambda: mod.count_groups({"a": ["b", "c"], "b": ["a", "c"], "c": ["a", "b"]}), 1)
    case("count_groups({\"a\": [], \"b\": [], \"c\": []})", lambda: mod.count_groups({"a": [], "b": [], "c": []}), 3)
    case("count_groups({\"a\": [\"d\"], \"b\": [\"c\"], \"c\": [\"b\"], \"d\": [\"a\", \"e\"], \"e\": [\"d\"], \"f\": []})", lambda: mod.count_groups({"a": ["d"], "b": ["c"], "c": ["b"], "d": ["a", "e"], "e": ["d"], "f": []}), 3)
    case("count_groups({0: [1], 1: [0], 2: [3], 3: [2]})", lambda: mod.count_groups({0: [1], 1: [0], 2: [3], 3: [2]}), 2)


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.count_groups({i: [j for j in (i - 1, i + 1) if 0 <= j < n] for i in range(n)})
