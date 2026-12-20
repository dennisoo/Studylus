def run(mod, case):
    case("one_hot([\"red\", \"blue\"], [\"red\", \"green\", \"blue\"])", lambda: mod.one_hot(["red", "blue"], ["red", "green", "blue"]), [[1, 0, 0], [0, 0, 1]])
    case("one_hot([\"pink\"], [\"red\", \"blue\"])", lambda: mod.one_hot(["pink"], ["red", "blue"]), [[0, 0]])
    case("one_hot([], [\"a\", \"b\"])", lambda: mod.one_hot([], ["a", "b"]), [])
    case("one_hot([\"a\", \"b\", \"a\"], [\"b\", \"a\"])", lambda: mod.one_hot(["a", "b", "a"], ["b", "a"]), [[0, 1], [1, 0], [0, 1]])
    case("one_hot([\"x\", \"a\"], [\"a\"])", lambda: mod.one_hot(["x", "a"], ["a"]), [[0], [1]])
