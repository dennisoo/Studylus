def run(mod, case):
    case("fewest_boats([70, 50, 80, 50], 100)", lambda: mod.fewest_boats([70, 50, 80, 50], 100), 3)
    case("fewest_boats([], 10)", lambda: mod.fewest_boats([], 10), 0)
    case("fewest_boats([5], 5)", lambda: mod.fewest_boats([5], 5), 1)
    case("fewest_boats([1, 2], 3)", lambda: mod.fewest_boats([1, 2], 3), 1)
    case("fewest_boats([3, 2, 2, 1], 3)", lambda: mod.fewest_boats([3, 2, 2, 1], 3), 3)
    case("fewest_boats([1, 1, 1, 1], 5)", lambda: mod.fewest_boats([1, 1, 1, 1], 5), 2)
    case("fewest_boats([5, 5, 5], 5)", lambda: mod.fewest_boats([5, 5, 5], 5), 3)
    case("fewest_boats([1, 2, 3, 4], 5)", lambda: mod.fewest_boats([1, 2, 3, 4], 5), 2)
    case("fewest_boats([4, 1, 5, 2, 3], 6)", lambda: mod.fewest_boats([4, 1, 5, 2, 3], 6), 3)
    case("fewest_boats([1, 9, 1, 9], 10)", lambda: mod.fewest_boats([1, 9, 1, 9], 10), 2)
    case("fewest_boats([10, 9, 2, 1], 11)", lambda: mod.fewest_boats([10, 9, 2, 1], 11), 2)
    case("fewest_boats([3, 3, 3], 5)", lambda: mod.fewest_boats([3, 3, 3], 5), 3)

    def keeps_input():
        value = [3, 1]
        result = mod.fewest_boats(value, 4)
        return [result, value]

    case("Input stays unchanged", keeps_input, [1, [3, 1]])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.fewest_boats([1 + i % 5 for i in range(n)], 6)
