def run(mod, case):
    case("standardize([2, 4], [3, 7])", lambda: mod.standardize([2, 4], [3, 7]), ([-1.0, 1.0], [0.0, 4.0]))
    case("standardize([10, 20, 30], [100])", lambda: mod.standardize([10, 20, 30], [100]), ([-1.22, 0.0, 1.22], [9.8]))
    case("standardize([5, 5, 5], [7, 5])", lambda: mod.standardize([5, 5, 5], [7, 5]), ([0.0, 0.0, 0.0], [2.0, 0.0]))
    case("standardize([1, 2, 3, 4], [0, 10])", lambda: mod.standardize([1, 2, 3, 4], [0, 10]), ([-1.34, -0.45, 0.45, 1.34], [-2.24, 6.71]))

    def keeps_input():
        train = [1, 3]
        test = [5]
        result = mod.standardize(train, test)
        return [result, train, test]

    case("Input stays unchanged", keeps_input, [([-1.0, 1.0], [3.0]), [1, 3], [5]])
