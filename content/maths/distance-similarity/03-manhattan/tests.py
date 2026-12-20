def run(mod, case):
    case("manhattan([1, 1], [4, 5])", lambda: mod.manhattan([1, 1], [4, 5]), 7)
    case("manhattan([4, 5], [1, 1])", lambda: mod.manhattan([4, 5], [1, 1]), 7)
    case("manhattan([-2, 3], [1, -1])", lambda: mod.manhattan([-2, 3], [1, -1]), 7)
    case("manhattan([2, 2], [2, 2])", lambda: mod.manhattan([2, 2], [2, 2]), 0)
    case("manhattan([5], [-3])", lambda: mod.manhattan([5], [-3]), 8)
    case("manhattan([1, 2, 3], [3, 0, 7])", lambda: mod.manhattan([1, 2, 3], [3, 0, 7]), 8)
    case("manhattan([0, 0, 0, 0], [1, -1, 2, -2])", lambda: mod.manhattan([0, 0, 0, 0], [1, -1, 2, -2]), 6)
    case("manhattan([0.5, 1], [1, 3])", lambda: mod.manhattan([0.5, 1], [1, 3]), 2.5)
    case("Different sizes raise ValueError", lambda: error_of(lambda: mod.manhattan([1, 2], [1, 2, 3])), "ValueError")

    def keeps_input():
        p, q = [1, 1], [4, 5]
        result = mod.manhattan(p, q)
        return [result, p, q]

    case("Input stays unchanged", keeps_input, [7, [1, 1], [4, 5]])


def error_of(fn):
    try:
        fn()
    except ValueError:
        return "ValueError"
    except Exception as error:
        return type(error).__name__
    return "no error"
