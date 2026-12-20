def run(mod, case):
    case("build_graph([[\"a\", \"b\"], [\"a\", \"c\"]])", lambda: mod.build_graph([["a", "b"], ["a", "c"]]), {"a": ["b", "c"], "b": ["a"], "c": ["a"]})
    case("build_graph([])", lambda: mod.build_graph([]), {})
    case("build_graph([[\"x\", \"y\"]])", lambda: mod.build_graph([["x", "y"]]), {"x": ["y"], "y": ["x"]})
    case("build_graph([[\"a\", \"b\"], [\"b\", \"c\"], [\"c\", \"a\"]])", lambda: mod.build_graph([["a", "b"], ["b", "c"], ["c", "a"]]), {"a": ["b", "c"], "b": ["a", "c"], "c": ["b", "a"]})
    case("build_graph([[\"a\", \"b\"], [\"c\", \"d\"]])", lambda: mod.build_graph([["a", "b"], ["c", "d"]]), {"a": ["b"], "b": ["a"], "c": ["d"], "d": ["c"]})
    case("build_graph([[1, 0], [0, 2]])", lambda: mod.build_graph([[1, 0], [0, 2]]), {1: [0], 0: [1, 2], 2: [0]})

    def keeps_input():
        value = [["a", "b"]]
        result = mod.build_graph(value)
        return [result, value]

    case("Input stays unchanged", keeps_input, [{"a": ["b"], "b": ["a"]}, [["a", "b"]]])
