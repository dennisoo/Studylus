def run(mod, case):
    case("combine_by_tag([('a', 1), ('b', 2), ('a', 3)])", lambda: mod.combine_by_tag([("a", 1), ("b", 2), ("a", 3)]), {"a": [1, 3], "b": [2]})
    case("combine_by_tag([])", lambda: mod.combine_by_tag([]), {})
    case("combine_by_tag([('x', 5), ('x', 9), ('y', 1)])", lambda: mod.combine_by_tag([("x", 5), ("x", 9), ("y", 1)]), {"x": [5, 9], "y": [1]})

    def keeps_input():
        records = [("b", 2), ("a", 1)]
        result = mod.combine_by_tag(records)
        return [result, records]

    case("Input stays unchanged", keeps_input, [{"a": [1], "b": [2]}, [("b", 2), ("a", 1)]])
