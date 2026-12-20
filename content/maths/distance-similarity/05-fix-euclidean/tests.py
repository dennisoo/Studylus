def run(mod, case):
    case("euclidean([1, 1], [4, 5])", lambda: mod.euclidean([1, 1], [4, 5]), 5.0)
    case("euclidean([4, 5], [1, 1])", lambda: mod.euclidean([4, 5], [1, 1]), 5.0)
    case("euclidean([-1, -1], [4, 11])", lambda: mod.euclidean([-1, -1], [4, 11]), 13.0)
    case("euclidean([3, 3], [3, 3])", lambda: mod.euclidean([3, 3], [3, 3]), 0.0)
    case("euclidean([0], [-3])", lambda: mod.euclidean([0], [-3]), 3.0)
    case("euclidean([5, 0], [1, 0])", lambda: mod.euclidean([5, 0], [1, 0]), 4.0)
    case("euclidean([1, 2, 3], [3, 4, 4])", lambda: mod.euclidean([1, 2, 3], [3, 4, 4]), 3.0)
    case("euclidean([0, 0, 0, 0], [2, 2, 2, 2])", lambda: mod.euclidean([0, 0, 0, 0], [2, 2, 2, 2]), 4.0)
    case("Different sizes raise ValueError", lambda: error_of(lambda: mod.euclidean([1, 2], [1, 2, 3])), "ValueError")

    def keeps_input():
        p, q = [1, 1], [4, 5]
        result = mod.euclidean(p, q)
        return [result, p, q]

    case("Input stays unchanged", keeps_input, [5.0, [1, 1], [4, 5]])


def error_of(fn):
    try:
        fn()
    except ValueError:
        return "ValueError"
    except Exception as error:
        return type(error).__name__
    return "no error"
