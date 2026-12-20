def run(mod, case):
    case("is_symmetric([[1, 2], [2, 1]])", lambda: mod.is_symmetric([[1, 2], [2, 1]]), True)
    case("is_symmetric([[1, 2], [3, 1]])", lambda: mod.is_symmetric([[1, 2], [3, 1]]), False)
    case("is_symmetric([[5]])", lambda: mod.is_symmetric([[5]]), True)
    case("is_symmetric([[1, 2, 3]])", lambda: mod.is_symmetric([[1, 2, 3]]), False)
    case("is_symmetric([[1], [2], [3]])", lambda: mod.is_symmetric([[1], [2], [3]]), False)
    case("is_symmetric([[1, 7, -2], [7, 0, 5], [-2, 5, 3]])", lambda: mod.is_symmetric([[1, 7, -2], [7, 0, 5], [-2, 5, 3]]), True)
    case("is_symmetric([[1, 2, 3], [2, 1, 4], [3, 5, 1]])", lambda: mod.is_symmetric([[1, 2, 3], [2, 1, 4], [3, 5, 1]]), False)
    case("is_symmetric([[1, 2, 3], [2, 1, 4]])", lambda: mod.is_symmetric([[1, 2, 3], [2, 1, 4]]), False)
    case("is_symmetric([[1, 2], [2, 1], [3, 4]])", lambda: mod.is_symmetric([[1, 2], [2, 1], [3, 4]]), False)
    case("is_symmetric([[0, 0], [0, 0]])", lambda: mod.is_symmetric([[0, 0], [0, 0]]), True)
    case("is_symmetric([[0, -1], [1, 0]])", lambda: mod.is_symmetric([[0, -1], [1, 0]]), False)

    def keeps_input():
        m = [[1, 2], [2, 1]]
        result = mod.is_symmetric(m)
        return [result, m]

    case("Input stays unchanged", keeps_input, [True, [[1, 2], [2, 1]]])
