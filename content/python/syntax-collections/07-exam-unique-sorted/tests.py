def run(mod, case):
    case("unique_sorted([3, 1, 2, 3, 1])", lambda: mod.unique_sorted([3, 1, 2, 3, 1]), [1, 2, 3])
    case("unique_sorted([])", lambda: mod.unique_sorted([]), [])
    case("unique_sorted(['b', 'a', 'b'])", lambda: mod.unique_sorted(["b", "a", "b"]), ["a", "b"])
