def run(mod, case):
    case("shape([[1, 2, 3], [4, 5, 6]])", lambda: mod.shape([[1, 2, 3], [4, 5, 6]]), (2, 3))
    case("shape([[1, 2, 3]])", lambda: mod.shape([[1, 2, 3]]), (1, 3))
    case("shape([[1], [2], [3]])", lambda: mod.shape([[1], [2], [3]]), (3, 1))
    case("shape([[7]])", lambda: mod.shape([[7]]), (1, 1))
    case("shape([[0, 0], [0, 0], [0, 0], [0, 0]])", lambda: mod.shape([[0, 0], [0, 0], [0, 0], [0, 0]]), (4, 2))
    case("shape([[-1, 2], [3, -4]])", lambda: mod.shape([[-1, 2], [3, -4]]), (2, 2))

    def keeps_input():
        m = [[1, 2, 3], [4, 5, 6]]
        result = mod.shape(m)
        return [result, m]

    case("Input stays unchanged", keeps_input, [(2, 3), [[1, 2, 3], [4, 5, 6]]])
