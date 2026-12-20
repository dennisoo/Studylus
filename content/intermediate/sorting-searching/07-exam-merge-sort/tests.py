def run(mod, case):
    case("merge_sort([5, 2, 9, 1])", lambda: mod.merge_sort([5, 2, 9, 1]), [1, 2, 5, 9])
    case("merge_sort([])", lambda: mod.merge_sort([]), [])
    case("merge_sort([7])", lambda: mod.merge_sort([7]), [7])
    case("merge_sort([3, 1, 2])", lambda: mod.merge_sort([3, 1, 2]), [1, 2, 3])
    case("merge_sort([6, 5, 4, 3, 2, 1])", lambda: mod.merge_sort([6, 5, 4, 3, 2, 1]), [1, 2, 3, 4, 5, 6])
    case("merge_sort([2, 1, 2, 1, 2])", lambda: mod.merge_sort([2, 1, 2, 1, 2]), [1, 1, 2, 2, 2])
    case("merge_sort([0, -4, 12, -4, 8])", lambda: mod.merge_sort([0, -4, 12, -4, 8]), [-4, -4, 0, 8, 12])

    def keeps_input():
        numbers = [3, 1, 2]
        result = mod.merge_sort(numbers)
        return [result, numbers]

    case("Input stays unchanged", keeps_input, [[1, 2, 3], [3, 1, 2]])


# Input of growing size: the coach compares how the number of steps grows.
def grow(mod, n):
    mod.merge_sort(list(range(n, 0, -1)))
