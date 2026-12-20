def outcome(fn):
    try:
        return fn()
    except ValueError:
        return "ValueError"


def with_list(mod, values):
    """The median and the list after the call, to see whether the input was changed."""
    given = list(values)
    return mod.median(given), given


def run(mod, case):
    case("median([4, 6, 36, 8, 6])", lambda: mod.median([4, 6, 36, 8, 6]), 6)
    case("median([9, 1, 5, 3])", lambda: mod.median([9, 1, 5, 3]), 4.0)
    case("median([7])", lambda: mod.median([7]), 7)
    case("median([8, 2])", lambda: mod.median([8, 2]), 5.0)
    case("median([3, 1, 2])", lambda: mod.median([3, 1, 2]), 2)
    case("median([5, 5, 5, 5])", lambda: mod.median([5, 5, 5, 5]), 5.0)
    case("median([-5, -1, -9])", lambda: mod.median([-5, -1, -9]), -5)
    case("median([-4, 3, -2, 1])", lambda: mod.median([-4, 3, -2, 1]), -0.5)
    case("median([1, 2, 2, 3, 100])", lambda: mod.median([1, 2, 2, 3, 100]), 2)
    case("median([2, 1, 4, 3, 5, 6])", lambda: mod.median([2, 1, 4, 3, 5, 6]), 3.5)
    case("list unchanged after median([3, 1, 2])", lambda: with_list(mod, [3, 1, 2]), (2, [3, 1, 2]))
    case("list unchanged after median([9, 1, 5, 3])", lambda: with_list(mod, [9, 1, 5, 3]), (4.0, [9, 1, 5, 3]))
    case("median([])", lambda: outcome(lambda: mod.median([])), "ValueError")
