def run(mod, case):
    case("pick_sums([3, 4, 2, 1], 5)", lambda: mod.pick_sums([3, 4, 2, 1], 5), [[3, 2], [4, 1]])
    case("pick_sums([5], 3)", lambda: mod.pick_sums([5], 3), [])
    case("pick_sums([], 0)", lambda: mod.pick_sums([], 0), [[]])
    case("pick_sums([], 4)", lambda: mod.pick_sums([], 4), [])
    case("pick_sums([4, 1], 0)", lambda: mod.pick_sums([4, 1], 0), [[]])
    case("pick_sums([1, 1], 1)", lambda: mod.pick_sums([1, 1], 1), [[1], [1]])
    case("pick_sums([2, 3, 5], 5)", lambda: mod.pick_sums([2, 3, 5], 5), [[2, 3], [5]])
    case("pick_sums([1, 2, 3], 6)", lambda: mod.pick_sums([1, 2, 3], 6), [[1, 2, 3]])
    case("pick_sums([1, 2, 3, 4], 5)", lambda: mod.pick_sums([1, 2, 3, 4], 5), [[1, 4], [2, 3]])
    case("pick_sums([1, 2, 1], 3)", lambda: mod.pick_sums([1, 2, 1], 3), [[1, 2], [2, 1]])

    def keeps_input():
        value = [2, 1]
        result = mod.pick_sums(value, 2)
        return [result, value]

    case("Input stays unchanged", keeps_input, [[[2]], [2, 1]])
