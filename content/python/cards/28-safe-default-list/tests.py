def run(mod, case):
    case("push_tag('v1')", lambda: mod.push_tag("v1"), ["v1"])
    case("push_tag('v2', ['v1'])", lambda: mod.push_tag("v2", ["v1"]), ["v1", "v2"])
    def isolated():
        a = mod.push_tag("a")
        b = mod.push_tag("b")
        return (a, b)
    case("Separate default calls stay isolated", isolated, (["a"], ["b"]))
