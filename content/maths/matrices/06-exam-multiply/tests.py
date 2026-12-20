def error_name(fn):
    try:
        fn()
    except ValueError:
        return "ValueError"
    return "no error"


def run(mod, case):
    case("multiply([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]])", lambda: mod.multiply([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]), [[58, 64], [139, 154]])
    case("multiply([[1, 2], [3, 4]], [[0, 1], [1, 0]])", lambda: mod.multiply([[1, 2], [3, 4]], [[0, 1], [1, 0]]), [[2, 1], [4, 3]])
    case("multiply([[0, 1], [1, 0]], [[1, 2], [3, 4]])", lambda: mod.multiply([[0, 1], [1, 0]], [[1, 2], [3, 4]]), [[3, 4], [1, 2]])
    case("multiply([[1, 2, 3]], [[4], [5], [6]])", lambda: mod.multiply([[1, 2, 3]], [[4], [5], [6]]), [[32]])
    case("multiply([[1], [2], [3]], [[4, 5, 6]])", lambda: mod.multiply([[1], [2], [3]], [[4, 5, 6]]), [[4, 5, 6], [8, 10, 12], [12, 15, 18]])
    case("multiply([[1, 2, 3], [4, 5, 6]], [[1], [0], [2]])", lambda: mod.multiply([[1, 2, 3], [4, 5, 6]], [[1], [0], [2]]), [[7], [16]])
    case("multiply([[-1, 2], [0, -3]], [[2], [-1]])", lambda: mod.multiply([[-1, 2], [0, -3]], [[2], [-1]]), [[-4], [3]])
    case("multiply([[5]], [[-4]])", lambda: mod.multiply([[5]], [[-4]]), [[-20]])
    case("multiply([[0, 0], [0, 0]], [[3, 4], [5, 6]])", lambda: mod.multiply([[0, 0], [0, 0]], [[3, 4], [5, 6]]), [[0, 0], [0, 0]])
    case("multiply([[1, 2, 3]], [[1, 2, 3]]) raises", lambda: error_name(lambda: mod.multiply([[1, 2, 3]], [[1, 2, 3]])), "ValueError")
    case("multiply([[1, 2], [3, 4]], [[1, 2, 3]]) raises", lambda: error_name(lambda: mod.multiply([[1, 2], [3, 4]], [[1, 2, 3]])), "ValueError")
    case("multiply([[1, 2, 3]], [[1], [2]]) raises", lambda: error_name(lambda: mod.multiply([[1, 2, 3]], [[1], [2]])), "ValueError")
    case("multiply([[1, 2], [3, 4]], [[1], [2], [3]]) raises", lambda: error_name(lambda: mod.multiply([[1, 2], [3, 4]], [[1], [2], [3]])), "ValueError")

    def keeps_input():
        a = [[1, 2, 3], [4, 5, 6]]
        b = [[7, 8], [9, 10], [11, 12]]
        result = mod.multiply(a, b)
        return [result, a, b]

    case("Inputs stay unchanged", keeps_input, [[[58, 64], [139, 154]], [[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]]])

    def new_rows():
        a = [[1, 2], [3, 4]]
        result = mod.multiply(a, [[1, 0], [0, 1]])
        result[0][0] = 99
        return a

    case("Result does not share rows with the input", new_rows, [[1, 2], [3, 4]])
