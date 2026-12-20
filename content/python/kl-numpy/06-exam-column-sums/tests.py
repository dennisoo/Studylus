def run(mod, case):
    case("column_sums([[1, 2, 3], [4, 5, 6]])", lambda: mod.column_sums([[1, 2, 3], [4, 5, 6]]), [5, 7, 9])
    case("column_sums([])", lambda: mod.column_sums([]), [])
    case("column_sums([[]])", lambda: mod.column_sums([[]]), [])
    case("column_sums([[10, -2], [5, 8], [-3, 4]])", lambda: mod.column_sums([[10, -2], [5, 8], [-3, 4]]), [12, 10])
