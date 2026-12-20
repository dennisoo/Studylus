def two_items():
    yield "a"
    yield "b"
    raise AssertionError("a third item was read before the first chunk was handed over")


def run(mod, case):
    case("list(chunks([1, 2, 3, 4, 5], 2))", lambda: list(mod.chunks([1, 2, 3, 4, 5], 2)), [[1, 2], [3, 4], [5]])
    case("list(chunks(iter('abcd'), 2))", lambda: list(mod.chunks(iter("abcd"), 2)), [["a", "b"], ["c", "d"]])
    case("list(chunks([], 3))", lambda: list(mod.chunks([], 3)), [])
    case("list(chunks([1, 2], 5))", lambda: list(mod.chunks([1, 2], 5)), [[1, 2]])
    case("list(chunks([0, None], 1))", lambda: list(mod.chunks([0, None], 1)), [[0], [None]])
    case("the first chunk of a stream with 'a', 'b', ...", lambda: next(mod.chunks(two_items(), 2)), ["a", "b"])
