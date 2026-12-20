def outcome(fn):
    try:
        return fn()
    except ValueError:
        return "ValueError"


def with_list(mod, values, limit):
    """The result and the list after the call, to see whether the input was changed."""
    given = list(values)
    return mod.outliers(given, limit), given


def run(mod, case):
    case("outliers([2, 4, 4, 4, 5, 5, 7, 9], 1)", lambda: mod.outliers([2, 4, 4, 4, 5, 5, 7, 9], 1), [2, 9])
    case("outliers([10, 12, 11, 13, 12, 95], 2)", lambda: mod.outliers([10, 12, 11, 13, 12, 95], 2), [95])
    case("outliers([2, 4, 4, 4, 5, 5, 7, 9], 1.9)", lambda: mod.outliers([2, 4, 4, 4, 5, 5, 7, 9], 1.9), [9])
    case("outliers([2, 4, 4, 4, 5, 5, 7, 9], 2) (exactly at the limit)", lambda: mod.outliers([2, 4, 4, 4, 5, 5, 7, 9], 2), [])
    case("outliers([2, 4, 4, 4, 5, 5, 7, 9], 0.5)", lambda: mod.outliers([2, 4, 4, 4, 5, 5, 7, 9], 0.5), [2, 7, 9])
    case("outliers([9, 4, 2, 5, 4, 7, 4, 5], 1)", lambda: mod.outliers([9, 4, 2, 5, 4, 7, 4, 5], 1), [9, 2])
    case("outliers([-9, -4, -4, -4, -5, -5, -7, -2], 1)", lambda: mod.outliers([-9, -4, -4, -4, -5, -5, -7, -2], 1), [-9, -2])
    case("outliers([2, 2, 5, 5, 5, 5, 5, 5, 5, 5], 1.5) (each copy)", lambda: mod.outliers([2, 2, 5, 5, 5, 5, 5, 5, 5, 5], 1.5), [2, 2])
    case("outliers([5, 5, 5], 1)", lambda: mod.outliers([5, 5, 5], 1), [])
    case("outliers([7], 1)", lambda: mod.outliers([7], 1), [])
    case("list unchanged after outliers([9, 2, 5, 5], 1)", lambda: with_list(mod, [9, 2, 5, 5], 1), ([9, 2], [9, 2, 5, 5]))
    case("outliers([], 1)", lambda: outcome(lambda: mod.outliers([], 1)), "ValueError")
