def run(mod, case):
    case("indexed_labels(['a', 'b'])", lambda: mod.indexed_labels(["a", "b"]), ["0: a", "1: b"])
    case("indexed_labels([])", lambda: mod.indexed_labels([]), [])
    case("indexed_labels(['only'])", lambda: mod.indexed_labels(["only"]), ["0: only"])
