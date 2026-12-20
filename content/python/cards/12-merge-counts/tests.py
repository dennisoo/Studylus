def run(mod, case):
    case("merge_counts({'a': 2, 'b': 1}, {'b': 3, 'c': 4})", lambda: mod.merge_counts({"a": 2, "b": 1}, {"b": 3, "c": 4}), {"a": 2, "b": 4, "c": 4})
    case("merge_counts({}, {})", lambda: mod.merge_counts({}, {}), {})
    def keeps_input():
        a = {"x": 1}
        b = {"x": 2}
        res = mod.merge_counts(a, b)
        return (res, a, b)
    case("Inputs stay unchanged", keeps_input, ({"x": 3}, {"x": 1}, {"x": 2}))
