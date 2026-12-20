def run(mod, case):
    case("sorted_copy([3, 1, 2])", lambda: mod.sorted_copy([3, 1, 2]), [1, 2, 3])
    case("sorted_copy([])", lambda: mod.sorted_copy([]), [])
    def keeps_input():
        original = [5, 2, 8]
        result = mod.sorted_copy(original)
        return (result, original)
    case("Input list stays unchanged", keeps_input, ([2, 5, 8], [5, 2, 8]))
