def run(mod, case):
    case("sum_list([3, 7, -2])", lambda: mod.sum_list([3, 7, -2]), 8)
    case("sum_list([5])", lambda: mod.sum_list([5]), 5)
    case("sum_list([])", lambda: mod.sum_list([]), 0)
    case("sum_list([-4, -6])", lambda: mod.sum_list([-4, -6]), -10)

    def keeps_input():
        original = [1, 2, 3]
        result = mod.sum_list(original)
        return (result, original)

    case("Input list stays unchanged", keeps_input, (6, [1, 2, 3]))


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.sum_list(list(range(n)))
