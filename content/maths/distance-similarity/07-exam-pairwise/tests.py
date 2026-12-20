def run(mod, case):
    case("pairwise([[0, 0], [3, 4]])", lambda: mod.pairwise([[0, 0], [3, 4]]), [[0.0, 5.0], [5.0, 0.0]])
    case("pairwise([[0, 0], [3, 4], [6, 8]])", lambda: mod.pairwise([[0, 0], [3, 4], [6, 8]]), [[0.0, 5.0, 10.0], [5.0, 0.0, 5.0], [10.0, 5.0, 0.0]])
    case("pairwise([[-1, -1], [2, 3]])", lambda: mod.pairwise([[-1, -1], [2, 3]]), [[0.0, 5.0], [5.0, 0.0]])
    case("pairwise([[0, 0], [1, 1], [2, 0]])", lambda: mod.pairwise([[0, 0], [1, 1], [2, 0]]), [[0.0, 1.4142, 2.0], [1.4142, 0.0, 1.4142], [2.0, 1.4142, 0.0]])
    case("pairwise([[1], [4], [-2]])", lambda: mod.pairwise([[1], [4], [-2]]), [[0.0, 3.0, 3.0], [3.0, 0.0, 6.0], [3.0, 6.0, 0.0]])
    case("pairwise([[0, 0, 0], [2, 3, 6], [2, 3, 6]])", lambda: mod.pairwise([[0, 0, 0], [2, 3, 6], [2, 3, 6]]), [[0.0, 7.0, 7.0], [7.0, 0.0, 0.0], [7.0, 0.0, 0.0]])
    case("pairwise([[1, 2]])", lambda: mod.pairwise([[1, 2]]), [[0.0]])
    case("pairwise([])", lambda: mod.pairwise([]), [])
    case("Different sizes raise ValueError", lambda: error_of(lambda: mod.pairwise([[1, 2], [3, 4], [5]])), "ValueError")

    def keeps_input():
        points = [[0, 0], [3, 4]]
        result = mod.pairwise(points)
        return [result, points]

    case("Input stays unchanged", keeps_input, [[[0.0, 5.0], [5.0, 0.0]], [[0, 0], [3, 4]]])

    def rows_are_separate():
        result = mod.pairwise([[0, 0], [3, 4]])
        result[0][0] = 99.0
        return result[1][1]

    case("Every row is its own list", rows_are_separate, 0.0)


def error_of(fn):
    try:
        fn()
    except ValueError:
        return "ValueError"
    except Exception as error:
        return type(error).__name__
    return "no error"
