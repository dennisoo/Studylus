def run(mod, case):
    case("dot([2, 1], [1, 3])", lambda: mod.dot([2, 1], [1, 3]), 5)
    case("dot([2, 1], [-1, 2])", lambda: mod.dot([2, 1], [-1, 2]), 0)
    case("dot([1, 2], [-1, -2])", lambda: mod.dot([1, 2], [-1, -2]), -5)
    case("dot([3], [4])", lambda: mod.dot([3], [4]), 12)
    case("dot([], [])", lambda: mod.dot([], []), 0)
    case("dot([1, 2, 3], [4, 5, 6])", lambda: mod.dot([1, 2, 3], [4, 5, 6]), 32)
    case("dot([0, 0], [7, 8])", lambda: mod.dot([0, 0], [7, 8]), 0)

    def keeps_input():
        u, v = [2, 1], [1, 3]
        result = mod.dot(u, v)
        return [result, u, v]

    case("Input stays unchanged", keeps_input, [5, [2, 1], [1, 3]])
