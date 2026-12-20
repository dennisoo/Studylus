def run(mod, case):
    case("merge([2, 7], [3, 5, 9])", lambda: mod.merge([2, 7], [3, 5, 9]), [2, 3, 5, 7, 9])
    case("merge([1, 4], [])", lambda: mod.merge([1, 4], []), [1, 4])
    case("merge([], [6])", lambda: mod.merge([], [6]), [6])
    case("merge([], [])", lambda: mod.merge([], []), [])
    case("merge([1, 2], [8, 9])", lambda: mod.merge([1, 2], [8, 9]), [1, 2, 8, 9])
    case("merge([8, 9], [1, 2])", lambda: mod.merge([8, 9], [1, 2]), [1, 2, 8, 9])
    case("merge([3, 3], [3])", lambda: mod.merge([3, 3], [3]), [3, 3, 3])
    case("merge([0], [-1, 1])", lambda: mod.merge([0], [-1, 1]), [-1, 0, 1])

    def keeps_input():
        left = [2, 7]
        right = [3, 5]
        result = mod.merge(left, right)
        return [result, left, right]

    case("Input stays unchanged", keeps_input, [[2, 3, 5, 7], [2, 7], [3, 5]])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.merge(list(range(n)), list(range(n)))
