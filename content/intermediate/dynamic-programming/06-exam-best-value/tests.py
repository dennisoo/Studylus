def run(mod, case):
    case("best_value([[2, 3], [3, 4], [4, 5]], 5)", lambda: mod.best_value([[2, 3], [3, 4], [4, 5]], 5), 7)
    case("best_value([[5, 10]], 4)", lambda: mod.best_value([[5, 10]], 4), 0)
    case("best_value([], 10)", lambda: mod.best_value([], 10), 0)
    case("best_value([[5, 10]], 5)", lambda: mod.best_value([[5, 10]], 5), 10)
    case("best_value([[1, 10]], 3)", lambda: mod.best_value([[1, 10]], 3), 10)
    case("best_value([[4, 7], [2, 4], [2, 4]], 4)", lambda: mod.best_value([[4, 7], [2, 4], [2, 4]], 4), 8)
    case("best_value([[3, 9], [2, 5], [2, 5]], 4)", lambda: mod.best_value([[3, 9], [2, 5], [2, 5]], 4), 10)
    case("best_value([[1, 1]], 0)", lambda: mod.best_value([[1, 1]], 0), 0)
    case("best_value([[3, 4], [4, 5], [7, 10]], 7)", lambda: mod.best_value([[3, 4], [4, 5], [7, 10]], 7), 10)
    case("best_value([[1, 2], [2, 3], [3, 1]], 9)", lambda: mod.best_value([[1, 2], [2, 3], [3, 1]], 9), 6)
    case("best_value([[1, 1], [5, 10], [4, 7], [4, 7]], 8)", lambda: mod.best_value([[1, 1], [5, 10], [4, 7], [4, 7]], 8), 14)

    def keeps_input():
        value = [[3, 1], [1, 2]]
        result = mod.best_value(value, 4)
        return [result, value]

    case("Input stays unchanged", keeps_input, [3, [[3, 1], [1, 2]]])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.best_value([[1 + i % 3, 1 + i % 5] for i in range(n)], n)
