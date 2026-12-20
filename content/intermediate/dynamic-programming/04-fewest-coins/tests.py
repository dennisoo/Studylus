def run(mod, case):
    case("fewest_coins([1, 3, 4], 6)", lambda: mod.fewest_coins([1, 3, 4], 6), 2)
    case("fewest_coins([2], 3)", lambda: mod.fewest_coins([2], 3), None)
    case("fewest_coins([1, 2, 5], 11)", lambda: mod.fewest_coins([1, 2, 5], 11), 3)
    case("fewest_coins([5], 0)", lambda: mod.fewest_coins([5], 0), 0)
    case("fewest_coins([1], 1)", lambda: mod.fewest_coins([1], 1), 1)
    case("fewest_coins([5, 2], 6)", lambda: mod.fewest_coins([5, 2], 6), 3)
    case("fewest_coins([7, 3], 5)", lambda: mod.fewest_coins([7, 3], 5), None)
    case("fewest_coins([1, 5, 6, 9], 11)", lambda: mod.fewest_coins([1, 5, 6, 9], 11), 2)
    case("fewest_coins([4, 6], 2)", lambda: mod.fewest_coins([4, 6], 2), None)
    case("fewest_coins([1, 5, 8], 15)", lambda: mod.fewest_coins([1, 5, 8], 15), 3)

    def keeps_input():
        value = [4, 1, 3]
        result = mod.fewest_coins(value, 6)
        return [result, value]

    case("Input stays unchanged", keeps_input, [2, [4, 1, 3]])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.fewest_coins([1, 3, 4], n)
