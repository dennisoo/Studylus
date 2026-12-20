def two_numbers():
    yield 4
    yield 6
    raise AssertionError("a third number was read, but only two sums were needed")


def first_two(generator):
    return [next(generator), next(generator)]


def run(mod, case):
    case("list(running_total([1, 2, 3]))", lambda: list(mod.running_total([1, 2, 3])), [1, 3, 6])
    case("list(running_total([]))", lambda: list(mod.running_total([])), [])
    case("list(running_total([5, -5, 0]))", lambda: list(mod.running_total([5, -5, 0])), [5, 0, 0])
    case("the first two sums of a stream with 4, 6, ...", lambda: first_two(mod.running_total(two_numbers())), [4, 10])
