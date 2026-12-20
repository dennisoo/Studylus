def outcome(fn):
    try:
        return fn()
    except ValueError:
        return "ValueError"


def with_list(mod, values):
    """The variance and the list after the call, to see whether the input was changed."""
    given = list(values)
    return mod.variance(given), given


def run(mod, case):
    case("variance([1, 3])", lambda: mod.variance([1, 3]), 1.0)
    case("variance([2, 4, 4, 4, 5, 5, 7, 9])", lambda: mod.variance([2, 4, 4, 4, 5, 5, 7, 9]), 4.0)
    case("variance([5])", lambda: mod.variance([5]), 0.0)
    case("variance([7, 7, 7])", lambda: mod.variance([7, 7, 7]), 0.0)
    case("variance([1, 2, 3, 4])", lambda: mod.variance([1, 2, 3, 4]), 1.25)
    case("variance([-1, 1, -1, 1])", lambda: mod.variance([-1, 1, -1, 1]), 1.0)
    case("variance([0, 10])", lambda: mod.variance([0, 10]), 25.0)
    case("list unchanged after variance([3, 1])", lambda: with_list(mod, [3, 1]), (1.0, [3, 1]))
    case("variance([])", lambda: outcome(lambda: mod.variance([])), "ValueError")
