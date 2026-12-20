def run(mod, case):
    case("walk([[1, 0], [0, 2], [-3, 1]], [0, 0])", lambda: mod.walk([[1, 0], [0, 2], [-3, 1]], [0, 0]), [-2, 3])
    case("walk([], [4, 5])", lambda: mod.walk([], [4, 5]), [4, 5])
    case("walk([[1, 0]], [10, 10])", lambda: mod.walk([[1, 0]], [10, 10]), [11, 10])
    case("walk([[2, -2]], [0, 0])", lambda: mod.walk([[2, -2]], [0, 0]), [2, -2])
    case("walk([[1, 1, 1], [2, 2, 2], [-3, 0, 1]], [1, 1, 1])", lambda: mod.walk([[1, 1, 1], [2, 2, 2], [-3, 0, 1]], [1, 1, 1]), [1, 4, 5])
    case("walk([[5], [-5]], [0])", lambda: mod.walk([[5], [-5]], [0]), [0])
    case("walk([], [])", lambda: mod.walk([], []), [])

    def keeps_input():
        steps, start = [[1, 0], [0, 2]], [3, 3]
        result = mod.walk(steps, start)
        return [result, steps, start]

    case("Input stays unchanged", keeps_input, [[4, 5], [[1, 0], [0, 2]], [3, 3]])

    def new_list():
        start = [1, 2]
        result = mod.walk([], start)
        return result is not start and result == [1, 2]

    case("Returns a new list", new_list, True)
