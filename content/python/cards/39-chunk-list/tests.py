def run(mod, case):
    case("chunk_list([1, 2, 3, 4, 5], 2)", lambda: mod.chunk_list([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]])
    case("chunk_list([], 3)", lambda: mod.chunk_list([], 3), [])
    case("chunk_list([1, 2], 5)", lambda: mod.chunk_list([1, 2], 5), [[1, 2]])
