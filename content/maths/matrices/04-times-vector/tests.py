def run(mod, case):
    case("times_vector([[3, 2, 5], [4, 1, 6]], [2, 1, 3])", lambda: mod.times_vector([[3, 2, 5], [4, 1, 6]], [2, 1, 3]), [23, 27])
    case("times_vector([[1, 0], [0, 1]], [5, -7])", lambda: mod.times_vector([[1, 0], [0, 1]], [5, -7]), [5, -7])
    case("times_vector([[1, 2, 3]], [4, 5, 6])", lambda: mod.times_vector([[1, 2, 3]], [4, 5, 6]), [32])
    case("times_vector([[1], [2], [3]], [4])", lambda: mod.times_vector([[1], [2], [3]], [4]), [4, 8, 12])
    case("times_vector([[5]], [-3])", lambda: mod.times_vector([[5]], [-3]), [-15])
    case("times_vector([[0, 0], [0, 0], [0, 0]], [9, 9])", lambda: mod.times_vector([[0, 0], [0, 0], [0, 0]], [9, 9]), [0, 0, 0])
    case("times_vector([[1, -1], [-2, 3]], [4, 5])", lambda: mod.times_vector([[1, -1], [-2, 3]], [4, 5]), [-1, 7])
    case("times_vector([[1, 2], [3, 4], [5, 6]], [1, 1])", lambda: mod.times_vector([[1, 2], [3, 4], [5, 6]], [1, 1]), [3, 7, 11])

    def keeps_input():
        m = [[3, 2, 5], [4, 1, 6]]
        v = [2, 1, 3]
        result = mod.times_vector(m, v)
        return [result, m, v]

    case("Inputs stay unchanged", keeps_input, [[23, 27], [[3, 2, 5], [4, 1, 6]], [2, 1, 3]])
