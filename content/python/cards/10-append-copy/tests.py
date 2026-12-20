def run(mod, case):
    case("append_copy([1, 2], 3)", lambda: mod.append_copy([1, 2], 3), [1, 2, 3])
    case("append_copy([], 5)", lambda: mod.append_copy([], 5), [5])
    def keeps_input():
        original = [7, 8]
        result = mod.append_copy(original, 9)
        return (result, original)
    case("Original list stays unchanged", keeps_input, ([7, 8, 9], [7, 8]))
