def run(mod, case):
    case("closest([0, 0], [[3, 4], [1, 1], [5, 5]])", lambda: mod.closest([0, 0], [[3, 4], [1, 1], [5, 5]]), 1)
    case("closest([1, 1], [[4, 4], [6, 1]])", lambda: mod.closest([1, 1], [[4, 4], [6, 1]]), 0)
    case("closest([0, 0], [[3, 4], [-3, -4], [0, 6]])", lambda: mod.closest([0, 0], [[3, 4], [-3, -4], [0, 6]]), 0)
    case("closest([0, 0], [[6, 0], [0, -5], [3, 4]])", lambda: mod.closest([0, 0], [[6, 0], [0, -5], [3, 4]]), 1)
    case("closest([-2, -2], [[1, 1], [-3, -3], [5, 5]])", lambda: mod.closest([-2, -2], [[1, 1], [-3, -3], [5, 5]]), 1)
    case("closest([2, 2], [[5, 5], [2, 2]])", lambda: mod.closest([2, 2], [[5, 5], [2, 2]]), 1)
    case("closest([0, 0], [[1, 9], [2, 0]])", lambda: mod.closest([0, 0], [[1, 9], [2, 0]]), 1)
    case("closest([5], [[1], [9], [6]])", lambda: mod.closest([5], [[1], [9], [6]]), 2)
    case("closest([0, 0, 0], [[2, 2, 2], [1, 2, 2], [3, 0, 0]])", lambda: mod.closest([0, 0, 0], [[2, 2, 2], [1, 2, 2], [3, 0, 0]]), 1)
    case("closest([9, 9], [[0, 0]])", lambda: mod.closest([9, 9], [[0, 0]]), 0)
    case("Different sizes raise ValueError", lambda: error_of(lambda: mod.closest([1, 2], [[1, 2, 3]])), "ValueError")
    case("A later point of a different size raises ValueError", lambda: error_of(lambda: mod.closest([1, 2], [[1, 2], [1, 2, 3]])), "ValueError")

    def keeps_input():
        point = [0, 0]
        others = [[3, 4], [1, 1]]
        result = mod.closest(point, others)
        return [result, point, others]

    case("Input stays unchanged", keeps_input, [1, [0, 0], [[3, 4], [1, 1]]])


def error_of(fn):
    try:
        fn()
    except ValueError:
        return "ValueError"
    except Exception as error:
        return type(error).__name__
    return "no error"
