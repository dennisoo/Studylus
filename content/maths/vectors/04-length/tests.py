def run(mod, case):
    case("length([3, 4])", lambda: mod.length([3, 4]), 5.0)
    case("length([-3, 4])", lambda: mod.length([-3, 4]), 5.0)
    case("length([0, 0])", lambda: mod.length([0, 0]), 0.0)
    case("length([1, 1])", lambda: mod.length([1, 1]), 1.41)
    case("length([2, 3, 6])", lambda: mod.length([2, 3, 6]), 7.0)
    case("length([-7])", lambda: mod.length([-7]), 7.0)
    case("length([1, 1, 1, 1])", lambda: mod.length([1, 1, 1, 1]), 2.0)
    case("length([])", lambda: mod.length([]), 0.0)

    def keeps_input():
        v = [3, 4]
        result = mod.length(v)
        return [result, v]

    case("Input stays unchanged", keeps_input, [5.0, [3, 4]])
