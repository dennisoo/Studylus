def run(mod, case):
    case("product([2, 3, 4])", lambda: mod.product([2, 3, 4]), 24)
    case("product([5, -2])", lambda: mod.product([5, -2]), -10)
    case("product([7, 0, 9])", lambda: mod.product([7, 0, 9]), 0)
    case("product([])", lambda: mod.product([]), 1)

    def keeps_input():
        original = [2, 3]
        result = mod.product(original)
        return (result, original)

    case("Input list stays unchanged", keeps_input, (6, [2, 3]))


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.product([1] * n)
