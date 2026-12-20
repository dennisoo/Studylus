def run(mod, case):
    case("largest_in([3, 9, 2])", lambda: mod.largest_in([3, 9, 2]), 9)
    case("largest_in([-8, -3, -10])", lambda: mod.largest_in([-8, -3, -10]), -3)
    case("largest_in([5])", lambda: mod.largest_in([5]), 5)
    case("largest_in([])", lambda: mod.largest_in([]), None)

    def keeps_input():
        original = [4, 1, 7]
        result = mod.largest_in(original)
        return (result, original)

    case("Input list stays unchanged", keeps_input, (7, [4, 1, 7]))


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.largest_in(list(range(n)))
