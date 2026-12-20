def run(mod, case):
    case("sort_numbers([5, 2, 9, 1])", lambda: mod.sort_numbers([5, 2, 9, 1]), [1, 2, 5, 9])
    case("sort_numbers([1, 2, 3])", lambda: mod.sort_numbers([1, 2, 3]), [1, 2, 3])
    case("sort_numbers([])", lambda: mod.sort_numbers([]), [])
    case("sort_numbers([4, 3, 2, 1])", lambda: mod.sort_numbers([4, 3, 2, 1]), [1, 2, 3, 4])
    case("sort_numbers([3, 1, 3, 2])", lambda: mod.sort_numbers([3, 1, 3, 2]), [1, 2, 3, 3])
    case("sort_numbers([0, -5, 10, -1])", lambda: mod.sort_numbers([0, -5, 10, -1]), [-5, -1, 0, 10])

    def keeps_input():
        numbers = [3, 1, 2]
        result = mod.sort_numbers(numbers)
        return [result, numbers]

    case("Input stays unchanged", keeps_input, [[1, 2, 3], [3, 1, 2]])
