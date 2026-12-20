def outcome(fn):
    try:
        return fn()
    except ValueError:
        return "ValueError"


def with_list(mod, values):
    """The mean and the list after the call, to see whether the input was changed."""
    given = list(values)
    return mod.mean(given), given


def run(mod, case):
    case("mean([2, 3, 4, 7])", lambda: mod.mean([2, 3, 4, 7]), 4.0)
    case("mean([1, 2])", lambda: mod.mean([1, 2]), 1.5)
    case("mean([5])", lambda: mod.mean([5]), 5.0)
    case("mean([-3, 3])", lambda: mod.mean([-3, 3]), 0.0)
    case("mean([-1, -2, -6])", lambda: mod.mean([-1, -2, -6]), -3.0)
    case("mean([4, 6, 6, 8, 36])", lambda: mod.mean([4, 6, 6, 8, 36]), 12.0)
    case("mean([2.5, 3.5])", lambda: mod.mean([2.5, 3.5]), 3.0)
    case("list unchanged after mean([7, 1, 4])", lambda: with_list(mod, [7, 1, 4]), (4.0, [7, 1, 4]))
    case("mean([])", lambda: outcome(lambda: mod.mean([])), "ValueError")
