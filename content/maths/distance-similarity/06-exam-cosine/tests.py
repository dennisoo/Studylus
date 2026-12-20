def run(mod, case):
    case("cosine([1, 2], [3, 6])", lambda: mod.cosine([1, 2], [3, 6]), 1.0)
    case("cosine([1, 0], [0, 1])", lambda: mod.cosine([1, 0], [0, 1]), 0.0)
    case("cosine([1, 2], [-1, -2])", lambda: mod.cosine([1, 2], [-1, -2]), -1.0)
    case("cosine([3, 4], [4, 3])", lambda: mod.cosine([3, 4], [4, 3]), 0.96)
    case("cosine([1, 2], [2, 1])", lambda: mod.cosine([1, 2], [2, 1]), 0.8)
    case("cosine([2, 1], [1, 3])", lambda: mod.cosine([2, 1], [1, 3]), 0.7071)
    case("cosine([2], [-7])", lambda: mod.cosine([2], [-7]), -1.0)
    case("cosine([1, 1, 1], [1, 1, 0])", lambda: mod.cosine([1, 1, 1], [1, 1, 0]), 0.8165)
    case("cosine([1, -2, 2], [2, 1, -2])", lambda: mod.cosine([1, -2, 2], [2, 1, -2]), -0.4444)
    case("cosine([0, 0, 5], [0, 0, 1])", lambda: mod.cosine([0, 0, 5], [0, 0, 1]), 1.0)
    case("cosine([0, 0], [1, 2]) raises ValueError", lambda: error_of(lambda: mod.cosine([0, 0], [1, 2])), "ValueError")
    case("cosine([1, 2], [0, 0]) raises ValueError", lambda: error_of(lambda: mod.cosine([1, 2], [0, 0])), "ValueError")
    case("cosine([1, 2], [1, 2, 3]) raises ValueError", lambda: error_of(lambda: mod.cosine([1, 2], [1, 2, 3])), "ValueError")

    def keeps_input():
        u, v = [3, 4], [4, 3]
        result = mod.cosine(u, v)
        return [result, u, v]

    case("Input stays unchanged", keeps_input, [0.96, [3, 4], [4, 3]])


def error_of(fn):
    try:
        fn()
    except ValueError:
        return "ValueError"
    except Exception as error:
        return type(error).__name__
    return "no error"
