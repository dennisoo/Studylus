def run(mod, case):
    case("format_pairs(['a', 'b'], [1, 2])", lambda: mod.format_pairs(["a", "b"], [1, 2]), ["a=1", "b=2"])
    case("format_pairs(['x'], [9, 10])", lambda: mod.format_pairs(["x"], [9, 10]), ["x=9"])
    case("format_pairs([], [])", lambda: mod.format_pairs([], []), [])
