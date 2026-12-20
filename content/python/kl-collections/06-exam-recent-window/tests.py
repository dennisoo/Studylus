def run(mod, case):
    case("recent_window(['a', 'b', 'c', 'd'], 2)", lambda: mod.recent_window(["a", "b", "c", "d"], 2), ["c", "d"])
    case("recent_window(['a', 'b'], 0)", lambda: mod.recent_window(["a", "b"], 0), [])
    case("recent_window(['a'], 5)", lambda: mod.recent_window(["a"], 5), ["a"])
    case("recent_window([], 3)", lambda: mod.recent_window([], 3), [])
    case("recent_window([1, 2, 3], -2)", lambda: mod.recent_window([1, 2, 3], -2), [])

    def keeps_input():
        items = [1, 2, 3]
        result = mod.recent_window(items, 2)
        return [result, items]

    case("Input stays unchanged", keeps_input, [[2, 3], [1, 2, 3]])
