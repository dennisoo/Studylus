def run(mod, case):
    case("append_item('a')", lambda: mod.append_item("a"), ["a"])
    case("append_item('b', ['x'])", lambda: mod.append_item("b", ["x"]), ["x", "b"])
    def two_calls():
        first = mod.append_item("one")
        second = mod.append_item("two")
        return (first, second)
    case("Separate calls do not share a list", two_calls, (["one"], ["two"]))
