def run(mod, case):
    case("count_paths([[0, 1, 0], [0, 0, 0]])", lambda: mod.count_paths([[0, 1, 0], [0, 0, 0]]), 1)
    case("count_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]])", lambda: mod.count_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]), 2)
    case("count_paths([[0]])", lambda: mod.count_paths([[0]]), 1)
    case("count_paths([[0, 0], [0, 0]])", lambda: mod.count_paths([[0, 0], [0, 0]]), 2)
    case("count_paths([[0], [1], [0]])", lambda: mod.count_paths([[0], [1], [0]]), 0)
    case("count_paths([[0, 0, 0, 0]])", lambda: mod.count_paths([[0, 0, 0, 0]]), 1)
    case("count_paths([[0, 1, 0]])", lambda: mod.count_paths([[0, 1, 0]]), 0)
    case("count_paths([[0, 1], [1, 0]])", lambda: mod.count_paths([[0, 1], [1, 0]]), 0)
    case("count_paths([[0, 0], [0, 1]])", lambda: mod.count_paths([[0, 0], [0, 1]]), 0)
    case("count_paths([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]])", lambda: mod.count_paths([[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]), 10)

    def keeps_input():
        value = [[0, 0], [1, 0]]
        result = mod.count_paths(value)
        return [result, value]

    case("Input stays unchanged", keeps_input, [1, [[0, 0], [1, 0]]])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.count_paths([[0] * n for _ in range(n)])
