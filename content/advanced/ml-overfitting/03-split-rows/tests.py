def run(mod, case):
    case("split_rows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 0.25)", lambda: mod.split_rows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 0.25), ([1, 2, 3, 4, 5, 6, 7], [8, 9, 10]))
    case("split_rows(['a', 'b', 'c', 'd'], 0.5)", lambda: mod.split_rows(['a', 'b', 'c', 'd'], 0.5), (['a', 'b'], ['c', 'd']))
    case("split_rows([1, 2, 3, 4, 5], 0.2)", lambda: mod.split_rows([1, 2, 3, 4, 5], 0.2), ([1, 2, 3, 4], [5]))
    case("split_rows([4, 5, 6, 7, 8, 9, 10], 0.3)", lambda: mod.split_rows([4, 5, 6, 7, 8, 9, 10], 0.3), ([4, 5, 6, 7], [8, 9, 10]))
    case("split_rows([], 0.5)", lambda: mod.split_rows([], 0.5), ([], []))
    case("split_rows([1, 2, 3], 0.1)", lambda: mod.split_rows([1, 2, 3], 0.1), ([1, 2], [3]))

    def keeps_input():
        rows = [1, 2, 3, 4]
        result = mod.split_rows(rows, 0.5)
        return [result, rows]

    case("Input stays unchanged", keeps_input, [([1, 2], [3, 4]), [1, 2, 3, 4]])
