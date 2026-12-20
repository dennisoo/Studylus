def outcome(fn):
    try:
        return fn()
    except ValueError:
        return "ValueError"


def with_list(mod, values):
    """The result and the list after the call, to see whether the input was changed."""
    given = list(values)
    return mod.standardize(given), given


def run(mod, case):
    case("standardize([1, 3])", lambda: mod.standardize([1, 3]), [-1.0, 1.0])
    case("standardize([2, 4, 4, 4, 5, 5, 7, 9])", lambda: mod.standardize([2, 4, 4, 4, 5, 5, 7, 9]), [-1.5, -0.5, -0.5, -0.5, 0.0, 0.0, 1.0, 2.0])
    case("standardize([10, 20, 30])", lambda: mod.standardize([10, 20, 30]), [-1.22, 0.0, 1.22])
    case("standardize([9, 2, 5])", lambda: mod.standardize([9, 2, 5]), [1.28, -1.16, -0.12])
    case("standardize([0, 0, 0, 4])", lambda: mod.standardize([0, 0, 0, 4]), [-0.58, -0.58, -0.58, 1.73])
    case("standardize([-3, 3])", lambda: mod.standardize([-3, 3]), [-1.0, 1.0])
    case("standardize([2, 6])", lambda: mod.standardize([2, 6]), [-1.0, 1.0])
    case("list unchanged after standardize([3, 1])", lambda: with_list(mod, [3, 1]), ([1.0, -1.0], [3, 1]))
    case("standardize([4, 4, 4])", lambda: outcome(lambda: mod.standardize([4, 4, 4])), "ValueError")
    case("standardize([7])", lambda: outcome(lambda: mod.standardize([7])), "ValueError")
    case("standardize([])", lambda: outcome(lambda: mod.standardize([])), "ValueError")
