def run(mod, case):
    case("double_all([2, 5, -1])", lambda: mod.double_all([2, 5, -1]), [4, 10, -2])
    case("double_all([0])", lambda: mod.double_all([0]), [0])
    case("double_all([])", lambda: mod.double_all([]), [])

    def keeps_input():
        original = [1, 3, 5]
        result = mod.double_all(original)
        return (result, original)

    case("Input list stays unchanged", keeps_input, ([2, 6, 10], [1, 3, 5]))


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.double_all(list(range(n)))
