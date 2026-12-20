def run(mod, case):
    case("find_indices(['a', 'b', 'a'], 'a')", lambda: mod.find_indices(["a", "b", "a"], "a"), [0, 2])
    case("find_indices([1, 2], 9)", lambda: mod.find_indices([1, 2], 9), [])
