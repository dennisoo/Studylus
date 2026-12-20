def run(mod, case):
    case("with_extra([1, 2], 3)", lambda: mod.with_extra([1, 2], 3), [1, 2, 3])
    case("with_extra([], 9)", lambda: mod.with_extra([], 9), [9])
    def keeps_input():
        original = [4, 5]
        result = mod.with_extra(original, 6)
        return (result, original)
    case("Original list stays unchanged", keeps_input, ([4, 5, 6], [4, 5]))
