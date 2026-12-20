def run(mod, case):
    case("fill_missing([1, None, 3], [None, 5])", lambda: mod.fill_missing([1, None, 3], [None, 5]), ([1, 2.0, 3], [2.0, 5]))
    case("fill_missing([1, 2, 100, None], [10, None, 20])", lambda: mod.fill_missing([1, 2, 100, None], [10, None, 20]), ([1, 2, 100, 2.0], [10, 2.0, 20]))
    case("fill_missing([2, 4, None, 6, 10], [None, None])", lambda: mod.fill_missing([2, 4, None, 6, 10], [None, None]), ([2, 4, 5.0, 6, 10], [5.0, 5.0]))
    case("fill_missing([1, 2], [3])", lambda: mod.fill_missing([1, 2], [3]), ([1, 2], [3]))
    case("fill_missing([None, 7], [None])", lambda: mod.fill_missing([None, 7], [None]), ([7.0, 7], [7.0]))

    def keeps_input():
        train = [1, None, 5]
        test = [None]
        result = mod.fill_missing(train, test)
        return [result, train, test]

    case("Input stays unchanged", keeps_input, [([1, 3.0, 5], [3.0]), [1, None, 5], [None]])
