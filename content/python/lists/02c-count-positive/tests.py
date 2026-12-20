def run(mod, case):
    case("count_positive([3, -1, 0, 5, 2])", lambda: mod.count_positive([3, -1, 0, 5, 2]), 3)
    case("count_positive([-5, -2, 0])", lambda: mod.count_positive([-5, -2, 0]), 0)
    case("count_positive([1])", lambda: mod.count_positive([1]), 1)
    case("count_positive([])", lambda: mod.count_positive([]), 0)

    def keeps_input():
        original = [-1, 4, 0]
        result = mod.count_positive(original)
        return (result, original)

    case("Input list stays unchanged", keeps_input, (1, [-1, 4, 0]))


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.count_positive(list(range(1, n + 1)))
