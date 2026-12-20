def run(mod, case):
    case("transpose([[1, 2], [3, 4]])", lambda: mod.transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]])
    case("transpose([[1, 2, 3], [4, 5, 6]])", lambda: mod.transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]])
    case("transpose([[1, 2], [3, 4], [5, 6]])", lambda: mod.transpose([[1, 2], [3, 4], [5, 6]]), [[1, 3, 5], [2, 4, 6]])
    case("transpose([[1, 2, 3]])", lambda: mod.transpose([[1, 2, 3]]), [[1], [2], [3]])
    case("transpose([[1], [2], [3]])", lambda: mod.transpose([[1], [2], [3]]), [[1, 2, 3]])
    case("transpose([[7]])", lambda: mod.transpose([[7]]), [[7]])
    case("transpose([[0, -1, 2], [-3, 0, 4]])", lambda: mod.transpose([[0, -1, 2], [-3, 0, 4]]), [[0, -3], [-1, 0], [2, 4]])
    case("transpose(transpose(m)) is m", lambda: mod.transpose(mod.transpose([[1, 2, 3], [4, 5, 6]])), [[1, 2, 3], [4, 5, 6]])

    def keeps_input():
        m = [[1, 2, 3], [4, 5, 6]]
        result = mod.transpose(m)
        return [result, m]

    case("Input stays unchanged", keeps_input, [[[1, 4], [2, 5], [3, 6]], [[1, 2, 3], [4, 5, 6]]])

    def new_rows():
        m = [[7]]
        result = mod.transpose(m)
        result[0][0] = 0
        return m

    case("Result does not share rows with the input", new_rows, [[7]])
