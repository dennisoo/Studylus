def run(mod, case):
    case("nearest_label([[0, 0], [5, 5]], ['a', 'b'], [1, 1])", lambda: mod.nearest_label([[0, 0], [5, 5]], ["a", "b"], [1, 1]), "a")
    case("nearest_label([[0, 0], [5, 5]], ['a', 'b'], [4, 4])", lambda: mod.nearest_label([[0, 0], [5, 5]], ["a", "b"], [4, 4]), "b")
    case("nearest_label([[1, 1], [2, 8], [9, 2]], ['x', 'y', 'z'], [3, 7])", lambda: mod.nearest_label([[1, 1], [2, 8], [9, 2]], ["x", "y", "z"], [3, 7]), "y")
    case("nearest_label([[0, 0], [5, 10]], ['a', 'b'], [4, 0])", lambda: mod.nearest_label([[0, 0], [5, 10]], ["a", "b"], [4, 0]), "a")
    case("nearest_label([[-2, -2], [2, 2]], [0, 1], [-1, -3])", lambda: mod.nearest_label([[-2, -2], [2, 2]], [0, 1], [-1, -3]), 0)
    case("nearest_label([[3, 3]], ['only'], [0, 0])", lambda: mod.nearest_label([[3, 3]], ["only"], [0, 0]), "only")

    def keeps_input():
        points = [[0, 0], [5, 5]]
        result = mod.nearest_label(points, ["a", "b"], [4, 4])
        return [result, points]

    case("Input stays unchanged", keeps_input, ["b", [[0, 0], [5, 5]]])
